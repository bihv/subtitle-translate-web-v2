"use client";

import { suggestWithGemini, translateWithGemini } from './geminiApi';
import { translateWithOpenRouter, translateWithOpenRouterBatch } from './openrouterApi';
import { AbortError, isAbortError, isRateLimitError, sleep } from './rateLimiter';
import type {
  AIProvider,
  BatchProgress,
  FailedBatchInfo,
  OnTranslationItem,
  SubtitleItem,
  TranslationResult,
} from './types';
import { calculateDynamicBatchSize } from './utils';

export type { BatchProgress, FailedBatchInfo } from './types';
export { calculateDynamicBatchSize } from './utils';

export type BatchEngineStatus = 'idle' | 'running' | 'paused' | 'completed' | 'aborted';

export interface BatchConfig {
  provider: AIProvider;
  model?: string;
  apiKey?: string;
  batchSize?: number;
  concurrentBatches: number;
  retryCount: number;
  contextWindow: number;
}

export interface BatchTranslatorCallbacks {
  onProgress?: (progress: BatchProgress) => void;
  onBatchStart?: (batchIndex: number, items: SubtitleItem[]) => void;
  onBatchItemResult?: (batchIndex: number, itemOffset: number, item: SubtitleItem) => void;
  onBatchResult?: (batchIndex: number, items: SubtitleItem[], success: boolean, error?: string) => void;
  onError?: (failure: FailedBatchInfo) => void;
  onStatusChange?: (status: BatchEngineStatus) => void;
  onComplete?: (summary: {
    items: SubtitleItem[];
    failedBatches: FailedBatchInfo[];
    aborted: boolean;
  }) => void;
}

export interface StartTranslationOptions {
  subtitles: SubtitleItem[];
  targetLanguage: string;
  prompt?: string;
  signal?: AbortSignal;
}

const DEFAULT_CONFIG: BatchConfig = {
  provider: 'gemini',
  concurrentBatches: 3,
  retryCount: 1,
  contextWindow: 3,
};

/**
 * Call the configured AI provider for a single batch of texts.
 */
async function translateBatchWithProvider(
  texts: string[],
  targetLanguage: string,
  prompt: string,
  context: string,
  config: Pick<BatchConfig, 'provider' | 'model' | 'apiKey'>,
  signal?: AbortSignal,
  onItem?: OnTranslationItem
): Promise<TranslationResult[]> {
  if (config.provider === 'openrouter') {
    return translateWithOpenRouterBatch(texts, targetLanguage, prompt, context, {
      model: config.model,
      apiKey: config.apiKey,
      signal,
      onItem,
    });
  }

  return translateWithGemini({
    texts,
    targetLanguage,
    prompt,
    context,
    model: config.model,
    apiKey: config.apiKey,
    signal,
    onItem,
  });
}

/**
 * Retry or translate a single SubtitleItem cleanly with optional context.
 */
export async function retrySingleItem(
  item: SubtitleItem,
  options: {
    targetLanguage: string;
    prompt?: string;
    context?: string;
    provider: AIProvider;
    model?: string;
    apiKey?: string;
    signal?: AbortSignal;
  }
): Promise<SubtitleItem> {
  const results = await translateBatchWithProvider(
    [item.text],
    options.targetLanguage,
    options.prompt || '',
    options.context || '',
    {
      provider: options.provider,
      model: options.model,
      apiKey: options.apiKey,
    },
    options.signal
  );

  const first = results[0];
  if (!first || first.error || !first.text) {
    return {
      ...item,
      status: 'error',
      error: first?.error || 'Translation returned empty result',
    };
  }

  return {
    ...item,
    translatedText: first.text,
    status: 'translated',
    error: undefined,
  };
}

/**
 * Generate a single alternative translation style for a subtitle line.
 */
export async function generateTranslationSuggestion(
  text: string,
  options: {
    targetLanguage: string;
    stylePrompt: string;
    provider: AIProvider;
    model?: string;
    apiKey?: string;
    signal?: AbortSignal;
  }
): Promise<TranslationResult> {
  if (options.provider === 'openrouter') {
    const res = await translateWithOpenRouter(
      text,
      options.targetLanguage,
      'auto',
      options.stylePrompt,
      {
        model: options.model,
        apiKey: options.apiKey,
        signal: options.signal,
      }
    );
    return res.success
      ? { text: res.translatedText }
      : { text: '', error: res.error || 'Failed to generate suggestion' };
  }

  return suggestWithGemini(text, options.targetLanguage, options.stylePrompt, {
    model: options.model,
    apiKey: options.apiKey,
    signal: options.signal,
  });
}

/**
 * Provider-agnostic batch translation engine with dynamic batch sizing,
 * pause/resume/abort controls, rolling context window, and batch/item retry helpers.
 */
export class BatchTranslator {
  private config: BatchConfig;
  private callbacks: BatchTranslatorCallbacks;
  private items: SubtitleItem[] = [];
  private failedBatches: Map<number, FailedBatchInfo> = new Map();
  private completedBatchIndices: Set<number> = new Set();
  private resolvedBatchSize: number = 10;
  private totalBatches: number = 0;
  private targetLanguage: string = '';
  private promptTemplate: string = '';

  private status: BatchEngineStatus = 'idle';
  private isPaused: boolean = false;
  private pauseResolvers: Array<() => void> = [];
  private abortController: AbortController = new AbortController();

  constructor(config: Partial<BatchConfig> = {}, callbacks: BatchTranslatorCallbacks = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.callbacks = callbacks;
  }

  updateConfig(config: Partial<BatchConfig>): void {
    this.config = { ...this.config, ...config };
  }

  getStatus(): BatchEngineStatus {
    return this.status;
  }

  getBatchSize(): number {
    return this.resolvedBatchSize;
  }

  getItems(): SubtitleItem[] {
    return this.items.map((item) => ({ ...item }));
  }

  getFailedBatches(): FailedBatchInfo[] {
    return Array.from(this.failedBatches.values()).sort((a, b) => a.batchIndex - b.batchIndex);
  }

  private setStatus(next: BatchEngineStatus): void {
    this.status = next;
    this.callbacks.onStatusChange?.(next);
  }

  private async waitIfPaused(signal: AbortSignal): Promise<void> {
    while (this.isPaused && !signal.aborted) {
      await new Promise<void>((resolve) => {
        this.pauseResolvers.push(resolve);
      });
    }
    if (signal.aborted) {
      throw new AbortError();
    }
  }

  private releasePauseWaiters(): void {
    const resolvers = this.pauseResolvers;
    this.pauseResolvers = [];
    for (const resolve of resolvers) {
      resolve();
    }
  }

  pause(): void {
    if (this.status !== 'running') return;
    this.isPaused = true;
    this.setStatus('paused');
  }

  resume(): void {
    if (this.status !== 'paused') return;
    this.isPaused = false;
    this.setStatus('running');
    this.releasePauseWaiters();
  }

  abort(): void {
    this.isPaused = false;
    this.abortController.abort();
    this.releasePauseWaiters();
  }

  stop(): void {
    this.abort();
  }

  private buildContextForBatch(batchIndex: number): string {
    const windowSize = this.config.contextWindow;
    if (windowSize <= 0 || batchIndex === 0) return '';

    const batchStart = batchIndex * this.resolvedBatchSize;
    const contextStart = Math.max(0, batchStart - windowSize);
    const contextSlice = this.items.slice(contextStart, batchStart);
    if (contextSlice.length === 0) return '';

    const lines = contextSlice.map((item) =>
      item.translatedText?.trim()
        ? `"${item.text}" -> "${item.translatedText}"`
        : `"${item.text}"`
    );
    return lines.join('\n');
  }

  private emitProgress(): void {
    const totalItems = this.items.length;
    const completedItems = this.items.filter((i) => i.status === 'translated').length;
    const failedItems = this.items.filter((i) => i.status === 'error').length;
    const processedItems = completedItems + failedItems;
    const percentage = totalItems > 0 ? Math.round((processedItems / totalItems) * 100) : 0;

    this.callbacks.onProgress?.({
      completedItems,
      totalItems,
      completedBatches: this.completedBatchIndices.size,
      totalBatches: this.totalBatches,
      currentBatchSize: this.resolvedBatchSize,
      percentage,
      failedItems,
    });
  }

  /**
   * Start translating all provided subtitles.
   */
  async start(options: StartTranslationOptions): Promise<SubtitleItem[]> {
    if (this.status === 'running' || this.status === 'paused') {
      throw new Error('Translation is already in progress');
    }

    this.targetLanguage = options.targetLanguage;
    this.promptTemplate = options.prompt || '';
    this.items = options.subtitles.map((item) => ({
      ...item,
      status: item.status ?? 'pending',
    }));
    this.failedBatches.clear();
    this.completedBatchIndices.clear();
    this.isPaused = false;
    this.abortController = new AbortController();

    // Link external AbortSignal if supplied
    const onExternalAbort = () => this.abort();
    if (options.signal) {
      if (options.signal.aborted) {
        this.abortController.abort();
      } else {
        options.signal.addEventListener('abort', onExternalAbort, { once: true });
      }
    }

    this.resolvedBatchSize =
      this.config.batchSize && this.config.batchSize > 0
        ? this.config.batchSize
        : calculateDynamicBatchSize(this.items);

    const batches: number[] = [];
    for (let i = 0; i < this.items.length; i += this.resolvedBatchSize) {
      batches.push(Math.floor(i / this.resolvedBatchSize));
    }
    this.totalBatches = batches.length;
    this.setStatus('running');
    this.emitProgress();

    try {
      const concurrency = Math.max(1, this.config.concurrentBatches);
      const workerCount = Math.min(concurrency, batches.length);
      let nextCursor = 0;

      const runWorker = async (): Promise<void> => {
        while (!this.abortController.signal.aborted) {
          await this.waitIfPaused(this.abortController.signal);
          const cursor = nextCursor++;
          if (cursor >= batches.length) {
            return;
          }
          await this.processBatch(batches[cursor], this.abortController.signal);
        }
      };

      await Promise.allSettled(Array.from({ length: workerCount }, () => runWorker()));

      const aborted = this.abortController.signal.aborted;
      if (aborted) {
        // Reset in-flight items back to pending so the user can inspect or restart cleanly
        this.items = this.items.map((item) =>
          item.status === 'translating' ? { ...item, status: 'pending' } : item
        );
        this.setStatus('aborted');
      } else {
        this.setStatus('completed');
      }

      this.emitProgress();
      this.callbacks.onComplete?.({
        items: this.getItems(),
        failedBatches: this.getFailedBatches(),
        aborted,
      });

      return this.getItems();
    } finally {
      options.signal?.removeEventListener('abort', onExternalAbort);
    }
  }

  private async processBatch(
    batchIndex: number,
    signal: AbortSignal,
    attempt: number = 0
  ): Promise<SubtitleItem[]> {
    await this.waitIfPaused(signal);

    const startIdx = batchIndex * this.resolvedBatchSize;
    const endIdx = Math.min(startIdx + this.resolvedBatchSize, this.items.length);
    const slice = this.items.slice(startIdx, endIdx);

    if (slice.length === 0) return [];

    // Mark batch items as translating and clear stale partial output on (re)start
    for (let i = startIdx; i < endIdx; i++) {
      this.items[i] = {
        ...this.items[i],
        translatedText: '',
        status: 'translating',
        error: undefined,
      };
    }
    this.callbacks.onBatchStart?.(
      batchIndex,
      this.items.slice(startIdx, endIdx).map((item) => ({ ...item }))
    );
    if (attempt > 0) {
      this.emitProgress();
    }

    try {
      const context = this.buildContextForBatch(batchIndex);
      const texts = slice.map((item) => item.text);
      const results = await translateBatchWithProvider(
        texts,
        this.targetLanguage,
        this.promptTemplate,
        context,
        this.config,
        signal,
        (offset, result) => {
          if (signal.aborted || offset < 0 || offset >= slice.length) {
            return;
          }
          if (!result.error && result.text) {
            const targetIdx = startIdx + offset;
            const updatedItem: SubtitleItem = {
              ...this.items[targetIdx],
              translatedText: result.text,
              status: 'translated',
              error: undefined,
            };
            this.items[targetIdx] = updatedItem;
            this.callbacks.onBatchItemResult?.(batchIndex, offset, { ...updatedItem });
            this.emitProgress();
          }
        }
      );

      if (signal.aborted) {
        throw new AbortError();
      }

      const hasError = results.some((r) => Boolean(r.error) || !r.text);
      if (hasError) {
        const firstError =
          results.find((r) => r.error)?.error || 'One or more translations failed';
        if (attempt < this.config.retryCount && !isRateLimitError({ message: firstError })) {
          await sleep(1500 * (attempt + 1), signal);
          return this.processBatch(batchIndex, signal, attempt + 1);
        }
        for (let offset = 0; offset < slice.length; offset++) {
          const res = results[offset];
          const itemError = res?.error || (!res?.text ? 'Empty translation' : undefined);
          this.items[startIdx + offset] = itemError
            ? { ...this.items[startIdx + offset], status: 'error', error: itemError }
            : {
                ...this.items[startIdx + offset],
                translatedText: res.text,
                status: 'translated',
                error: undefined,
              };
        }

        const failedItems = this.items.slice(startIdx, endIdx).map((item) => ({ ...item }));
        const failure: FailedBatchInfo = {
          batchIndex,
          batchSize: this.resolvedBatchSize,
          items: failedItems,
          error: firstError,
        };
        this.failedBatches.set(batchIndex, failure);
        this.completedBatchIndices.add(batchIndex);
        this.callbacks.onError?.(failure);
        this.callbacks.onBatchResult?.(batchIndex, failedItems, false, firstError);
        this.emitProgress();
        return failedItems;
      }

      for (let offset = 0; offset < slice.length; offset++) {
        this.items[startIdx + offset] = {
          ...this.items[startIdx + offset],
          translatedText: results[offset].text,
          status: 'translated',
          error: undefined,
        };
      }

      this.failedBatches.delete(batchIndex);
      this.completedBatchIndices.add(batchIndex);
      const updatedItems = this.items.slice(startIdx, endIdx).map((item) => ({ ...item }));
      this.callbacks.onBatchResult?.(batchIndex, updatedItems, true);
      this.emitProgress();
      return updatedItems;
    } catch (error: unknown) {
      if (signal.aborted || isAbortError(error)) {
        for (let i = startIdx; i < endIdx; i++) {
          if (this.items[i].status === 'translating') {
            this.items[i] = { ...this.items[i], status: 'pending' };
          }
        }
        throw error;
      }

      if (attempt < this.config.retryCount && !isRateLimitError(error)) {
        await sleep(1500 * (attempt + 1), signal);
        return this.processBatch(batchIndex, signal, attempt + 1);
      }

      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      for (let i = startIdx; i < endIdx; i++) {
        this.items[i] = { ...this.items[i], status: 'error', error: errorMessage };
      }

      const failedItems = this.items.slice(startIdx, endIdx).map((item) => ({ ...item }));
      const failure: FailedBatchInfo = {
        batchIndex,
        batchSize: this.resolvedBatchSize,
        items: failedItems,
        error: errorMessage,
      };
      this.failedBatches.set(batchIndex, failure);
      this.completedBatchIndices.add(batchIndex);
      this.callbacks.onError?.(failure);
      this.callbacks.onBatchResult?.(batchIndex, failedItems, false, errorMessage);
      this.emitProgress();
      return failedItems;
    }
  }

  /**
   * Retry a specific failed batch by its batchIndex.
   */
  async retryBatch(batchIndex: number): Promise<SubtitleItem[]> {
    const startIdx = batchIndex * this.resolvedBatchSize;
    if (startIdx < 0 || startIdx >= this.items.length) {
      throw new Error(`Invalid batch index ${batchIndex}`);
    }

    const retryController = new AbortController();
    return this.processBatch(batchIndex, retryController.signal, 0);
  }

  /**
   * Retry all currently failed batches sequentially.
   */
  async retryAllFailedBatches(): Promise<void> {
    const indices = this.getFailedBatches().map((f) => f.batchIndex);
    for (const batchIndex of indices) {
      await this.retryBatch(batchIndex);
    }
  }
}

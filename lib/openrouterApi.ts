"use client";

import { buildJsonlBatchPrompt, createJsonlStreamParser } from './jsonlParser';
import { DEFAULT_OPENROUTER_MODEL, OPENROUTER_FALLBACK_MODELS } from './models';
import { AbortError, isAbortError, RateLimiter } from './rateLimiter';
import type { OnTranslationItem, OpenRouterModel, TranslationResult } from './types';

export type { OnTranslationItem, OpenRouterModel, TranslationResult } from './types';

const OPENROUTER_MODEL_STORAGE_KEY = 'openrouter-model';
const CACHE_DURATION_MS = 5 * 60 * 1000;

const rateLimiter = new RateLimiter(1000, 3, 2);

let currentApiKey = '';
let currentModel = '';
let cachedModels: OpenRouterModel[] | null = null;
let lastFetchTime = 0;

class HttpError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}

interface OpenRouterApiModel {
  id: string;
  name: string;
  context_length: number;
  architecture?: {
    input_modalities?: string[];
    output_modalities?: string[];
  };
  pricing?: {
    prompt?: string;
    completion?: string;
  };
}

function getHeaders(apiKey?: string): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'HTTP-Referer': typeof window !== 'undefined' ? window.location.origin : '',
    'X-Title': 'SubtitleAI',
  };
  if (apiKey) {
    headers['Authorization'] = `Bearer ${apiKey}`;
  }
  return headers;
}

export function setOpenRouterApiKey(apiKey: string): void {
  currentApiKey = apiKey.trim();
}

export function getOpenRouterApiKey(): string {
  return currentApiKey;
}

export function setOpenRouterModel(model: string): void {
  currentModel = model;
  if (typeof window !== 'undefined') {
    localStorage.setItem(OPENROUTER_MODEL_STORAGE_KEY, model);
  }
}

export function getOpenRouterModel(): string {
  if (!currentModel && typeof window !== 'undefined') {
    currentModel =
      localStorage.getItem(OPENROUTER_MODEL_STORAGE_KEY) || DEFAULT_OPENROUTER_MODEL;
  }
  return currentModel || DEFAULT_OPENROUTER_MODEL;
}

/**
 * Fetch available text-capable models from OpenRouter API with 5-minute cache
 */
export async function fetchOpenRouterModels(): Promise<OpenRouterModel[]> {
  if (cachedModels && Date.now() - lastFetchTime < CACHE_DURATION_MS) {
    return cachedModels;
  }

  try {
    const response = await fetch('https://openrouter.ai/api/v1/models', {
      method: 'GET',
      headers: {
        'HTTP-Referer': typeof window !== 'undefined' ? window.location.origin : '',
        'X-Title': 'SubtitleAI Model Selector',
      },
    });

    if (!response.ok) {
      throw new HttpError(`Failed to fetch models: ${response.status}`, response.status);
    }

    const payload = (await response.json()) as { data?: OpenRouterApiModel[] };
    const rawModels = Array.isArray(payload.data) ? payload.data : [];

    const textModels = rawModels.filter(
      (model) =>
        model.architecture?.input_modalities?.includes('text') &&
        model.architecture?.output_modalities?.includes('text')
    );

    const transformed: OpenRouterModel[] = textModels.map((model) => {
      const promptPerToken = Number.parseFloat(model.pricing?.prompt ?? '0');
      const completionPerToken = Number.parseFloat(model.pricing?.completion ?? '0');
      const isFree = promptPerToken === 0 && completionPerToken === 0;

      const promptPerMillion =
        Number.isFinite(promptPerToken) && promptPerToken > 0
          ? promptPerToken * 1_000_000
          : 0;
      const completionPerMillion =
        Number.isFinite(completionPerToken) && completionPerToken > 0
          ? completionPerToken * 1_000_000
          : 0;

      return {
        id: model.id,
        name: model.name,
        context_length: model.context_length,
        pricing: {
          prompt: promptPerMillion,
          completion: completionPerMillion,
        },
        isFree,
      };
    });

    transformed.sort((a, b) => {
      if (a.isFree !== b.isFree) return a.isFree ? -1 : 1;
      return a.name.localeCompare(b.name);
    });

    cachedModels = transformed;
    lastFetchTime = Date.now();
    return transformed;
  } catch (error) {
    console.error('Failed to fetch OpenRouter models:', error);
    return OPENROUTER_FALLBACK_MODELS;
  }
}

export async function getOpenRouterModels(): Promise<OpenRouterModel[]> {
  return fetchOpenRouterModels();
}

export interface SingleOpenRouterResult {
  translatedText: string;
  success: boolean;
  error?: string;
}

/**
 * Translate a single subtitle text using OpenRouter API.
 * Supports an optional custom prompt (used for AI style suggestions).
 */
export async function translateWithOpenRouter(
  text: string,
  targetLanguage: string,
  sourceLanguage: string = 'auto',
  prompt?: string,
  options?: { model?: string; apiKey?: string; signal?: AbortSignal }
): Promise<SingleOpenRouterResult> {
  const apiKey = (options?.apiKey ?? currentApiKey).trim();
  if (!apiKey) {
    return {
      translatedText: '',
      success: false,
      error: 'OpenRouter API key not provided',
    };
  }

  const actualModel = options?.model || getOpenRouterModel();
  const userPrompt = prompt?.trim()
    ? `${prompt.replace(/\{language\}/gi, targetLanguage)}\n\nTarget language: ${targetLanguage}\nOriginal text: "${text}"\n\nReturn ONLY the translated text without quotes or explanations.`
    : `You are a professional subtitle translator. Translate the following text from ${sourceLanguage === 'auto' ? 'the detected language' : sourceLanguage} to ${targetLanguage}.

Important rules:
1. Preserve the original meaning and tone
2. Keep the translation concise and suitable for subtitles
3. Maintain proper punctuation and formatting
4. Do not add explanations or notes
5. Only return the translated text

Text to translate: "${text}"

Translation:`;

  try {
    return await rateLimiter.execute(async () => {
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: getHeaders(apiKey),
        signal: options?.signal,
        body: JSON.stringify({
          model: actualModel,
          messages: [{ role: 'user', content: userPrompt }],
          temperature: prompt ? 0.4 : 0.3,
          max_tokens: 1000,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const message =
          errorData?.error?.message ||
          `OpenRouter API error: ${response.status} ${response.statusText}`;
        throw new HttpError(message, response.status);
      }

      const data = await response.json();
      const content = data?.choices?.[0]?.message?.content;
      if (typeof content !== 'string' || !content.trim()) {
        throw new Error('Invalid response format from OpenRouter API');
      }

      return {
        translatedText: content.trim(),
        success: true,
      };
    }, options?.signal);
  } catch (error: unknown) {
    if (isAbortError(error)) {
      throw error;
    }
    return {
      translatedText: '',
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
}

type OpenRouterSseLineResult =
  | { type: 'ignore' }
  | { type: 'done' }
  | { type: 'delta'; content: string };

/**
 * Parse a single SSE line from OpenRouter chat completions stream.
 */
function parseOpenRouterSseLine(rawLine: string): OpenRouterSseLineResult {
  const cleanLine = rawLine.endsWith('\r') ? rawLine.slice(0, -1) : rawLine;
  if (!cleanLine || cleanLine.startsWith(':')) {
    return { type: 'ignore' };
  }
  if (!cleanLine.startsWith('data:')) {
    return { type: 'ignore' };
  }

  const dataStr = cleanLine.slice(5).trim();
  if (!dataStr) {
    return { type: 'ignore' };
  }
  if (dataStr === '[DONE]') {
    return { type: 'done' };
  }

  let parsed: {
    error?: string | { message?: string; code?: number | string };
    choices?: Array<{ delta?: { content?: unknown } }>;
  };
  try {
    parsed = JSON.parse(dataStr);
  } catch {
    return { type: 'ignore' };
  }

  if (parsed?.error) {
    const errMsg =
      typeof parsed.error === 'string'
        ? parsed.error
        : parsed.error?.message || 'OpenRouter streaming error';
    const status = typeof parsed.error === 'object' ? Number(parsed.error?.code) : NaN;
    if (Number.isInteger(status) && status >= 400) {
      throw new HttpError(errMsg, status);
    }
    throw new Error(errMsg);
  }

  const content = parsed?.choices?.[0]?.delta?.content;
  if (typeof content === 'string' && content.length > 0) {
    return { type: 'delta', content };
  }

  return { type: 'ignore' };
}

/**
 * Translate multiple subtitle texts in one batch via OpenRouter API using SSE streaming.
 * Throws HTTP 429 inside rateLimiter.execute so exponential backoff retries apply.
 */
export async function translateWithOpenRouterBatch(
  texts: string[],
  targetLanguage: string,
  prompt?: string,
  context?: string,
  options?: { model?: string; apiKey?: string; signal?: AbortSignal; onItem?: OnTranslationItem }
): Promise<TranslationResult[]> {
  if (texts.length === 0) return [];

  const apiKey = (options?.apiKey ?? currentApiKey).trim();
  if (!apiKey) {
    return texts.map(() => ({
      text: '',
      error: 'OpenRouter API key not provided',
    }));
  }

  const actualModel = options?.model || getOpenRouterModel();
  const batchPrompt = buildJsonlBatchPrompt({
    texts,
    targetLanguage,
    prompt,
    context,
  });

  try {
    return await rateLimiter.execute(async () => {
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: getHeaders(apiKey),
        signal: options?.signal,
        body: JSON.stringify({
          model: actualModel,
          messages: [{ role: 'user', content: batchPrompt }],
          temperature: 0.2,
          max_tokens: 8000,
          stream: true,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errorMessage =
          errorData?.error?.message ||
          `OpenRouter API error: ${response.status} ${response.statusText}`;
        throw new HttpError(errorMessage, response.status);
      }

      if (!response.body) {
        throw new Error('OpenRouter API response body is missing');
      }

      const parser = createJsonlStreamParser(texts.length, options?.onItem);
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      const signal = options?.signal;

      const onAbort = () => {
        void reader.cancel().catch(() => {});
      };
      signal?.addEventListener('abort', onAbort, { once: true });

      let sseBuffer = '';
      let hasContent = false;
      let streamDone = false;

      const handleLine = (line: string): boolean => {
        const parsed = parseOpenRouterSseLine(line);
        if (parsed.type === 'done') {
          return true;
        }
        if (parsed.type === 'delta') {
          if (parsed.content.trim()) {
            hasContent = true;
          }
          parser.push(parsed.content);
        }
        return false;
      };

      try {
        while (!streamDone) {
          if (signal?.aborted) {
            await reader.cancel().catch(() => {});
            throw new AbortError();
          }

          const { done, value } = await reader.read();
          if (signal?.aborted) {
            await reader.cancel().catch(() => {});
            throw new AbortError();
          }

          if (done) {
            sseBuffer += decoder.decode();
            break;
          }

          sseBuffer += decoder.decode(value, { stream: true });

          let newlineIdx = sseBuffer.indexOf('\n');
          while (newlineIdx !== -1) {
            const line = sseBuffer.slice(0, newlineIdx);
            sseBuffer = sseBuffer.slice(newlineIdx + 1);
            if (handleLine(line)) {
              streamDone = true;
              await reader.cancel().catch(() => {});
              break;
            }
            newlineIdx = sseBuffer.indexOf('\n');
          }
        }

        if (!streamDone && sseBuffer.length > 0) {
          handleLine(sseBuffer);
        }
      } finally {
        signal?.removeEventListener('abort', onAbort);
        try {
          reader.releaseLock();
        } catch {
          // Ignore if stream is already closed or released
        }
      }

      if (signal?.aborted) {
        throw new AbortError();
      }

      if (!hasContent) {
        throw new Error('Empty response from OpenRouter API');
      }

      return parser.flush();
    }, options?.signal);
  } catch (error: unknown) {
    if (isAbortError(error)) {
      throw error;
    }
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return texts.map(() => ({
      text: '',
      error: errorMessage,
    }));
  }
}

export interface OpenRouterConnectionResult {
  success: boolean;
  error?: string;
  warning?: string;
  credits?: number;
}

/**
 * Test OpenRouter API connection using the /credits endpoint.
 * Accepts an optional apiKey so callers do not need to mutate module state first.
 */
export async function testOpenRouterConnection(
  apiKey?: string
): Promise<OpenRouterConnectionResult> {
  const key = (apiKey ?? currentApiKey).trim();
  if (!key) {
    return {
      success: false,
      error: 'API key not provided',
    };
  }

  try {
    const response = await fetch('https://openrouter.ai/api/v1/credits', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${key}`,
        'HTTP-Referer': typeof window !== 'undefined' ? window.location.origin : '',
        'X-Title': 'SubtitleAI API Key Test',
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      if (response.status === 401) {
        return { success: false, error: 'Invalid API key' };
      }
      if (response.status === 403) {
        return { success: false, error: 'API key access denied' };
      }
      if (response.status === 429) {
        return { success: false, error: 'Rate limit exceeded' };
      }
      return {
        success: false,
        error: errorData?.error?.message || `HTTP ${response.status}`,
      };
    }

    const creditsData = await response.json().catch(() => ({}));
    const totalCredits = Number(creditsData?.data?.total_credits ?? 0);
    const totalUsage = Number(creditsData?.data?.total_usage ?? 0);
    const remainingCredits = totalCredits - totalUsage;

    if (remainingCredits < 0) {
      return {
        success: true,
        credits: remainingCredits,
        warning: 'LOW_CREDITS',
      };
    }

    return {
      success: true,
      credits: remainingCredits,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Connection failed',
    };
  }
}

/**
 * Validate an OpenRouter API key (convenience wrapper mirroring validateGeminiApiKey)
 */
export async function validateOpenRouterApiKey(
  apiKey: string
): Promise<{ valid: boolean; error?: string; warning?: string; credits?: number }> {
  const result = await testOpenRouterConnection(apiKey);
  return {
    valid: result.success,
    error: result.error,
    warning: result.warning,
    credits: result.credits,
  };
}

"use client";

import {
  GoogleGenAI,
  HarmBlockThreshold,
  HarmCategory,
  ThinkingLevel,
  type ThinkingConfig,
} from '@google/genai';
import { buildJsonlBatchPrompt, createJsonlStreamParser } from './jsonlParser';
import { DEFAULT_GEMINI_MODEL, normalizeGeminiModelId } from './models';
import { AbortError, isAbortError, RateLimiter } from './rateLimiter';
import type { OnTranslationItem, TranslationResult } from './types';

export type { OnTranslationItem, TranslationResult } from './types';

const GEMINI_MODEL_STORAGE_KEY = 'gemini_model';
const rateLimiter = new RateLimiter(500, 3, 2, 2500);

function getThinkingConfigForModel(modelId: string): ThinkingConfig | undefined {
  const lower = modelId.toLowerCase();
  if (!lower.startsWith('gemini-')) return undefined;
  // Reduce thinking overhead on Flash / Flash-Lite (Gemini 3+) and Hydrogen without touching
  // Gemma open models or flagship Neon/Carbon/Pro variants that may reject MINIMAL.
  if (
    lower.includes('flash') &&
    !lower.includes('2.5') &&
    !lower.includes('2.0') &&
    !lower.includes('1.5')
  ) {
    return { thinkingLevel: ThinkingLevel.MINIMAL };
  }
  if (lower.includes('hydrogen')) {
    return { thinkingLevel: ThinkingLevel.LOW };
  }
  return undefined;
}

let currentApiKey = '';
let currentModel = '';

const DEFAULT_SAFETY_SETTINGS = [
  { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_NONE },
  { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_NONE },
  { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_NONE },
  { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_NONE },
];

export function setApiKey(apiKey: string): void {
  currentApiKey = apiKey.trim();
}

export function getApiKey(): string {
  return currentApiKey;
}

export function setModel(model: string): void {
  currentModel = model;
  if (typeof window !== 'undefined') {
    localStorage.setItem(GEMINI_MODEL_STORAGE_KEY, model);
  }
}

export function getModel(): string {
  if (!currentModel && typeof window !== 'undefined') {
    const saved = localStorage.getItem(GEMINI_MODEL_STORAGE_KEY);
    currentModel = normalizeGeminiModelId(saved);
    if (saved && currentModel !== saved) {
      localStorage.setItem(GEMINI_MODEL_STORAGE_KEY, currentModel);
    }
  }
  return currentModel || DEFAULT_GEMINI_MODEL;
}

function createGeminiClient(apiKey?: string): GoogleGenAI {
  const key = (apiKey ?? currentApiKey).trim();
  if (!key) {
    throw new Error('Missing Gemini API key. Please provide a valid API key.');
  }
  return new GoogleGenAI({ apiKey: key });
}

/**
 * Validate a Gemini API key without exposing the SDK to UI components.
 */
export async function validateGeminiApiKey(
  apiKey: string
): Promise<{ valid: boolean; error?: string }> {
  const trimmedKey = apiKey.trim();
  if (!trimmedKey) {
    return { valid: false, error: 'API key is required' };
  }

  try {
    const ai = createGeminiClient(trimmedKey);
    await ai.models.generateContent({
      model: DEFAULT_GEMINI_MODEL,
      contents: 'Reply with OK',
      config: {
        maxOutputTokens: 8,
        temperature: 0,
      },
    });
    return { valid: true };
  } catch (error: unknown) {
    return {
      valid: false,
      error: error instanceof Error ? error.message : 'Failed to validate Gemini API key',
    };
  }
}

export interface TranslateOptions {
  texts: string[];
  targetLanguage: string;
  prompt?: string;
  context?: string;
  model?: string;
  apiKey?: string;
  signal?: AbortSignal;
  onItem?: OnTranslationItem;
}

/**
 * Translate an array of subtitle texts using the Gemini API (@google/genai)
 */
export async function translateWithGemini({
  texts,
  targetLanguage,
  prompt = '',
  context = '',
  model,
  apiKey,
  signal,
  onItem,
}: TranslateOptions): Promise<TranslationResult[]> {
  if (texts.length === 0) return [];

  try {
    const ai = createGeminiClient(apiKey);
    const modelToUse = model || getModel();

    return await rateLimiter.execute(async () => {
      if (signal?.aborted) {
        throw new AbortError();
      }

      const promptTemplate = buildJsonlBatchPrompt({
        texts,
        targetLanguage,
        prompt,
        context,
      });

      const thinkingConfig = getThinkingConfigForModel(modelToUse);

      const stream = await ai.models.generateContentStream({
        model: modelToUse,
        contents: promptTemplate,
        config: {
          safetySettings: DEFAULT_SAFETY_SETTINGS,
          temperature: 0.2,
          maxOutputTokens: 16384,
          ...(thinkingConfig ? { thinkingConfig } : {}),
          ...(signal ? { abortSignal: signal } : {}),
        },
      });

      const parser = createJsonlStreamParser(texts.length, onItem);
      let hasText = false;
      let lastFinishReason: string | undefined;

      for await (const chunk of stream) {
        if (signal?.aborted) {
          throw new AbortError();
        }

        const reason = chunk.candidates?.[0]?.finishReason;
        if (reason) {
          lastFinishReason = reason;
        }

        const chunkText = chunk.text;
        if (chunkText) {
          if (chunkText.trim()) {
            hasText = true;
          }
          parser.push(chunkText);
        }
      }

      if (signal?.aborted) {
        throw new AbortError();
      }

      if (!hasText) {
        throw new Error(
          lastFinishReason
            ? `Empty response from Gemini API (finishReason: ${lastFinishReason})`
            : 'Empty response from Gemini API'
        );
      }

      return parser.flush();
    }, signal);
  } catch (error: unknown) {
    if (isAbortError(error)) {
      throw error;
    }
    const message = error instanceof Error ? error.message : 'Unknown Gemini API error';
    return texts.map(() => ({ text: '', error: message }));
  }
}

/**
 * Generate a single styled translation suggestion using Gemini
 */
export async function suggestWithGemini(
  text: string,
  targetLanguage: string,
  stylePrompt: string,
  options?: { model?: string; apiKey?: string; signal?: AbortSignal }
): Promise<TranslationResult> {
  try {
    const ai = createGeminiClient(options?.apiKey);
    const modelToUse = options?.model || getModel();

    return await rateLimiter.execute(async () => {
      const thinkingConfig = getThinkingConfigForModel(modelToUse);
      const response = await ai.models.generateContent({
        model: modelToUse,
        contents: `${stylePrompt}\n\nTarget language: ${targetLanguage}\nOriginal subtitle: "${text}"\n\nReturn ONLY the translated subtitle text without quotes or explanations.`,
        config: {
          safetySettings: DEFAULT_SAFETY_SETTINGS,
          temperature: 0.4,
          maxOutputTokens: 512,
          ...(thinkingConfig ? { thinkingConfig } : {}),
          ...(options?.signal ? { abortSignal: options.signal } : {}),
        },
      });

      const resultText = response.text?.trim() || '';
      if (!resultText) {
        return { text: '', error: 'Empty suggestion response from Gemini API' };
      }
      return { text: resultText };
    }, options?.signal);
  } catch (error: unknown) {
    if (isAbortError(error)) {
      throw error;
    }
    return {
      text: '',
      error: error instanceof Error ? error.message : 'Failed to generate suggestion',
    };
  }
}

/**
 * Canonical types for SubtitleAI core library
 */

export type TranslationStatus = 'pending' | 'translating' | 'translated' | 'error';

export interface SubtitleItem {
  id: number;
  startTime: string;
  endTime: string;
  text: string;
  translatedText?: string;
  status?: TranslationStatus;
  error?: string;
}

export type SubtitleFormat = 'srt' | 'vtt' | 'ass';

export type AIProvider = 'gemini' | 'openrouter';

export type ModelTier = 'free' | 'paid';

export interface TranslationResult {
  text: string;
  error?: string;
}

export type OnTranslationItem = (index: number, result: TranslationResult) => void;

export interface ModelPricing {
  /** USD per 1M input tokens */
  inputPrice: number;
  /** USD per 1M output tokens */
  outputPrice: number;
}

export interface ModelInfo {
  id: string;
  name: string;
  provider: AIProvider;
  tier: ModelTier;
  contextLength: number;
  pricing: ModelPricing;
  description?: {
    en: string;
    vi: string;
  };
  isDefault?: boolean;
}

export interface OpenRouterModel {
  id: string;
  name: string;
  context_length: number;
  pricing: {
    /** Numeric USD per 1M input tokens */
    prompt: number;
    /** Numeric USD per 1M output tokens */
    completion: number;
  };
  isFree: boolean;
}

export interface BatchProgress {
  completedItems: number;
  totalItems: number;
  completedBatches: number;
  totalBatches: number;
  currentBatchSize: number;
  percentage: number;
  failedItems: number;
}

export interface FailedBatchInfo {
  batchIndex: number;
  batchSize: number;
  items: SubtitleItem[];
  error: string;
}

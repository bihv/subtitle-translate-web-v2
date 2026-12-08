import { getModelPricing } from './models';
import type { AIProvider, ModelPricing, OpenRouterModel } from './types';
import { calculateDynamicBatchSize } from './utils';

export interface TokenEstimate {
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  estimatedCost?: number;
}

export type ProviderPricing = ModelPricing;

const LANGUAGE_CHAR_PER_TOKEN: Record<string, number> = {
  English: 4,
  Vietnamese: 3.5,
  Chinese: 2,
  Japanese: 2.5,
  Korean: 3,
  Spanish: 4.2,
  French: 4.5,
  German: 5,
  Russian: 3.8,
  Arabic: 3.5,
  Thai: 3,
};

const LANGUAGE_OUTPUT_MULTIPLIER: Record<string, number> = {
  Vietnamese: 1.2,
  Chinese: 0.8,
  Japanese: 1.1,
  Korean: 1.1,
  Spanish: 1.3,
  French: 1.4,
  German: 1.5,
  Russian: 1.2,
  Arabic: 1.1,
  Thai: 1.0,
  English: 1.0,
};

/**
 * Normalize OpenRouter pricing (numeric per-1M-token or legacy string per-token) to ModelPricing (USD per 1M tokens).
 */
export function parseOpenRouterPricing(pricing: {
  prompt: number | string;
  completion: number | string;
}): ModelPricing | null {
  if (typeof pricing.prompt === 'number' && typeof pricing.completion === 'number') {
    if (!Number.isFinite(pricing.prompt) || !Number.isFinite(pricing.completion)) {
      return null;
    }
    return {
      inputPrice: Math.max(0, pricing.prompt),
      outputPrice: Math.max(0, pricing.completion),
    };
  }

  const promptStr = String(pricing.prompt).trim();
  const completionStr = String(pricing.completion).trim();

  if (promptStr === 'Free' || completionStr === 'Free') {
    return { inputPrice: 0, outputPrice: 0 };
  }

  const inputPerToken = Number.parseFloat(promptStr.replace('$', ''));
  const outputPerToken = Number.parseFloat(completionStr.replace('$', ''));

  if (!Number.isFinite(inputPerToken) || !Number.isFinite(outputPerToken)) {
    return null;
  }

  return {
    inputPrice: Math.max(0, inputPerToken * 1_000_000),
    outputPrice: Math.max(0, outputPerToken * 1_000_000),
  };
}

/**
 * Convenience helper to extract ModelPricing directly from an OpenRouterModel.
 */
export function getOpenRouterModelPricing(model: OpenRouterModel): ModelPricing {
  return {
    inputPrice: Math.max(0, model.pricing.prompt),
    outputPrice: Math.max(0, model.pricing.completion),
  };
}

/**
 * Estimate token count for text using language-adjusted character-per-token heuristics.
 */
export function estimateTokenCount(text: string, language: string = 'English'): number {
  if (!text || text.trim().length === 0) return 0;
  const ratio = LANGUAGE_CHAR_PER_TOKEN[language] || 4;
  return Math.ceil(text.length / ratio);
}

/**
 * Estimate input & output tokens for batch subtitle translation.
 * Accounts for per-batch prompt/JSON wrapper overhead and rolling context window.
 */
export function estimateSubtitleTokens(
  subtitles: ReadonlyArray<{ text: string }>,
  targetLanguage: string,
  customPrompt: string,
  contextPerBatch: number = 3,
  batchSize?: number
): TokenEstimate {
  if (!subtitles || subtitles.length === 0) {
    return { inputTokens: 0, outputTokens: 0, totalTokens: 0 };
  }

  const resolvedBatchSize =
    batchSize && batchSize > 0 ? batchSize : calculateDynamicBatchSize(subtitles);
  const batchCount = Math.ceil(subtitles.length / resolvedBatchSize);

  const basePromptTokens = estimateTokenCount(customPrompt, 'English');
  const sourceTextTokens = subtitles.reduce(
    (total, sub) => total + estimateTokenCount(sub.text, 'English'),
    0
  );

  // Per-batch instruction + JSON template wrapper overhead (~75 tokens per request)
  const instructionTokens = estimateTokenCount(
    `Translate to ${targetLanguage}. Return ONLY valid JSON with a translations array.`,
    'English'
  );
  const jsonWrapperPerBatchTokens = 65;
  const perBatchOverhead = (basePromptTokens + instructionTokens + jsonWrapperPerBatchTokens) * batchCount;

  // Context tokens apply to batches after the first batch
  const avgSubtitleTokens = sourceTextTokens / subtitles.length;
  const contextTokens =
    Math.max(0, batchCount - 1) * contextPerBatch * Math.ceil(avgSubtitleTokens * 2);

  const inputTokens = sourceTextTokens + perBatchOverhead + contextTokens;

  const outputMultiplier = LANGUAGE_OUTPUT_MULTIPLIER[targetLanguage] || 1.2;
  const outputJsonOverhead = batchCount * 12; // {"translations": [...]} wrapper tokens
  const outputTokens = Math.ceil(sourceTextTokens * outputMultiplier) + outputJsonOverhead;

  return {
    inputTokens,
    outputTokens,
    totalTokens: inputTokens + outputTokens,
  };
}

/**
 * Calculate estimated cost (USD) for a model and AI provider.
 */
export function calculateEstimatedCost(
  tokenEstimate: TokenEstimate,
  modelId: string,
  aiProvider: AIProvider = 'gemini',
  customPricing?: ModelPricing
): number {
  const pricing = customPricing ?? getModelPricing(modelId, aiProvider);
  if (!pricing) {
    return 0;
  }

  const inputCost = (tokenEstimate.inputTokens / 1_000_000) * pricing.inputPrice;
  const outputCost = (tokenEstimate.outputTokens / 1_000_000) * pricing.outputPrice;
  return inputCost + outputCost;
}

export function formatTokenCount(count: number): string {
  if (count < 1000) return count.toString();
  if (count < 1_000_000) return `${(count / 1000).toFixed(1)}K`;
  return `${(count / 1_000_000).toFixed(2)}M`;
}

export function formatCost(cost: number): string {
  if (cost === 0) return '$0.00';
  if (cost < 0.000001) return `$${cost.toExponential(2)}`;
  if (cost < 0.001) return `$${cost.toFixed(6)}`;
  if (cost < 0.01) return `$${cost.toFixed(4)}`;
  if (cost < 1) return `$${cost.toFixed(3)}`;
  return `$${cost.toFixed(2)}`;
}

/**
 * Get comprehensive token and cost estimate for subtitle translation.
 */
export function getTranslationEstimate(
  subtitles: ReadonlyArray<{ text: string }>,
  targetLanguage: string,
  customPrompt: string,
  modelId: string,
  aiProvider: AIProvider = 'gemini',
  customPricing?: ModelPricing,
  batchSize?: number
): TokenEstimate & { estimatedCost: number; pricingSource: 'live' | 'fallback' | 'none' } {
  const tokenEstimate = estimateSubtitleTokens(
    subtitles,
    targetLanguage,
    customPrompt,
    3,
    batchSize
  );

  const registryPricing = getModelPricing(modelId, aiProvider);
  const pricing = customPricing ?? registryPricing;
  const estimatedCost = calculateEstimatedCost(tokenEstimate, modelId, aiProvider, pricing);

  const pricingSource: 'live' | 'fallback' | 'none' = customPricing
    ? 'live'
    : registryPricing
      ? 'fallback'
      : 'none';

  return {
    ...tokenEstimate,
    estimatedCost,
    pricingSource,
  };
}

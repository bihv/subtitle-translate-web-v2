import type { AIProvider, ModelInfo, ModelPricing, ModelTier, OpenRouterModel } from './types';

export const DEFAULT_GEMINI_MODEL = 'gemma-4-31b-it';
export const DEFAULT_OPENROUTER_MODEL = 'meta-llama/llama-3.3-70b-instruct:free';

/**
 * Single source of truth for Gemini / Gemma models supported via Google AI.
 * Pricing is in USD per 1M tokens.
 */
export const GEMINI_MODELS: ModelInfo[] = [
  {
    id: 'gemma-4-31b-it',
    name: 'Gemma 4 31B IT',
    provider: 'gemini',
    tier: 'free',
    contextLength: 262144,
    pricing: { inputPrice: 0, outputPrice: 0 },
    description: {
      en: "Google's 4th gen open model, high reasoning performance & multimodal",
      vi: 'Mô hình mã nguồn mở thế hệ 4 của Google, hiệu suất suy luận cao và đa phương thức',
    },
    isDefault: true,
  },
  {
    id: 'gemma-4-26b-a4b-it',
    name: 'Gemma 4 26B A4B IT',
    provider: 'gemini',
    tier: 'free',
    contextLength: 262144,
    pricing: { inputPrice: 0, outputPrice: 0 },
    description: {
      en: "Google's Mixture-of-Experts model (4B active), ultra fast and optimized",
      vi: 'Mô hình Mixture-of-Experts của Google (4B active), phản hồi siêu nhanh và tối ưu',
    },
  },
  {
    id: 'gemini-3.8-flash',
    name: 'Gemini 3.8 Flash',
    provider: 'gemini',
    tier: 'free',
    contextLength: 1048576,
    pricing: { inputPrice: 0.75, outputPrice: 3.75 },
    description: {
      en: 'Fast high-reasoning Flash model with free tier & 1M token context',
      vi: 'Mô hình Flash tốc độ cao với khả năng suy luận mạnh, có gói miễn phí & context 1M token',
    },
  },
  {
    id: 'gemini-3.1-flash-lite',
    name: 'Gemini 3.1 Flash-Lite',
    provider: 'gemini',
    tier: 'free',
    contextLength: 1048576,
    pricing: { inputPrice: 0.1, outputPrice: 0.4 },
    description: {
      en: 'Lightweight ultra-low-latency model for large subtitle batches',
      vi: 'Mô hình nhẹ, độ trễ cực thấp cho các lô phụ đề lớn',
    },
  },
  {
    id: 'gemini-4-hydrogen',
    name: 'Gemini 4 Hydrogen',
    provider: 'gemini',
    tier: 'free',
    contextLength: 1048576,
    pricing: { inputPrice: 1.5, outputPrice: 7.5 },
    description: {
      en: 'High-speed Gemini 4 model with free tier & 1M token context',
      vi: 'Mô hình Gemini 4 tốc độ cao, có gói miễn phí & context 1M token',
    },
  },
  {
    id: 'gemini-4-neon',
    name: 'Gemini 4 Neon',
    provider: 'gemini',
    tier: 'paid',
    contextLength: 1048576,
    pricing: { inputPrice: 3.0, outputPrice: 15.0 },
    description: {
      en: 'High-performance Gemini 4 model for fast complex translation',
      vi: 'Mô hình Gemini 4 hiệu năng cao cho dịch thuật phức tạp tốc độ nhanh',
    },
  },
  {
    id: 'gemini-4-carbon',
    name: 'Gemini 4 Carbon',
    provider: 'gemini',
    tier: 'paid',
    contextLength: 1048576,
    pricing: { inputPrice: 4.0, outputPrice: 20.0 },
    description: {
      en: 'Flagship Gemini 4 reasoning model for nuanced, high-accuracy translation',
      vi: 'Mô hình suy luận đầu bảng Gemini 4 cho dịch thuật sắc thái và độ chính xác cao',
    },
  },
];

/**
 * Curated OpenRouter fallback models used when the live /models API is unreachable.
 * Numeric pricing is in USD per 1M tokens.
 */
export const OPENROUTER_FALLBACK_MODELS: OpenRouterModel[] = [
  {
    id: 'meta-llama/llama-3.3-70b-instruct:free',
    name: 'Llama 3.3 70B Instruct (Free)',
    context_length: 131072,
    pricing: { prompt: 0, completion: 0 },
    isFree: true,
  },
  {
    id: 'google/gemma-3-27b-it:free',
    name: 'Gemma 3 27B IT (Free)',
    context_length: 131072,
    pricing: { prompt: 0, completion: 0 },
    isFree: true,
  },
  {
    id: 'mistralai/mistral-small-3.1-24b-instruct:free',
    name: 'Mistral Small 3.1 24B (Free)',
    context_length: 128000,
    pricing: { prompt: 0, completion: 0 },
    isFree: true,
  },
  {
    id: 'google/gemini-3.8-flash',
    name: 'Google: Gemini 3.8 Flash',
    context_length: 1048576,
    pricing: { prompt: 0.75, completion: 3.75 },
    isFree: false,
  },
  {
    id: 'openai/gpt-4o-mini',
    name: 'OpenAI: GPT-4o Mini',
    context_length: 128000,
    pricing: { prompt: 0.15, completion: 0.6 },
    isFree: false,
  },
  {
    id: 'anthropic/claude-3.5-sonnet',
    name: 'Anthropic: Claude 3.5 Sonnet',
    context_length: 200000,
    pricing: { prompt: 3.0, completion: 15.0 },
    isFree: false,
  },
];

export const OPENROUTER_FALLBACK_MODEL_INFOS: ModelInfo[] = OPENROUTER_FALLBACK_MODELS.map((m) => ({
  id: m.id,
  name: m.name,
  provider: 'openrouter',
  tier: m.isFree ? 'free' : 'paid',
  contextLength: m.context_length,
  pricing: {
    inputPrice: m.pricing.prompt,
    outputPrice: m.pricing.completion,
  },
  isDefault: m.id === DEFAULT_OPENROUTER_MODEL,
}));

export function getModelsForProvider(provider: AIProvider): ModelInfo[] {
  return provider === 'gemini' ? GEMINI_MODELS : OPENROUTER_FALLBACK_MODEL_INFOS;
}

export function getModelInfo(modelId: string, provider?: AIProvider): ModelInfo | undefined {
  if (provider === 'gemini') {
    return GEMINI_MODELS.find((m) => m.id === modelId);
  }
  if (provider === 'openrouter') {
    return OPENROUTER_FALLBACK_MODEL_INFOS.find((m) => m.id === modelId);
  }
  return (
    GEMINI_MODELS.find((m) => m.id === modelId) ??
    OPENROUTER_FALLBACK_MODEL_INFOS.find((m) => m.id === modelId)
  );
}

export function getModelPricing(modelId: string, provider?: AIProvider): ModelPricing | undefined {
  return getModelInfo(modelId, provider)?.pricing;
}

export function getModelTier(
  modelId: string,
  provider?: AIProvider,
  customPricing?: ModelPricing
): ModelTier {
  if (customPricing) {
    return customPricing.inputPrice === 0 && customPricing.outputPrice === 0 ? 'free' : 'paid';
  }
  const info = getModelInfo(modelId, provider);
  if (info) {
    return info.tier;
  }
  const lower = modelId.toLowerCase();
  if (provider === 'openrouter') {
    return lower.includes(':free') ? 'free' : 'paid';
  }
  const paidKeywords = ['neon', 'carbon', 'argon', 'pro'];
  return paidKeywords.some((kw) => lower.includes(kw)) ? 'paid' : 'free';
}

/**
 * Migrate deprecated Gemini 1.5 / 2.0 / 2.5 model IDs to the current lineup,
 * preserving valid or custom newer model IDs and falling back to DEFAULT_GEMINI_MODEL if empty.
 */
export function normalizeGeminiModelId(modelId: string | null | undefined): string {
  const trimmed = modelId?.trim();
  if (!trimmed) return DEFAULT_GEMINI_MODEL;

  const normalized = trimmed.toLowerCase();
  if (normalized === 'gemini-2.5-flash-lite' || normalized.startsWith('gemini-2.5-flash-lite-')) {
    return 'gemini-3.1-flash-lite';
  }
  if (
    normalized === 'gemini-2.5-flash' ||
    normalized.startsWith('gemini-2.5-flash-') ||
    normalized.startsWith('gemini-2.0-flash') ||
    normalized.startsWith('gemini-1.5-flash')
  ) {
    return 'gemini-3.8-flash';
  }
  if (
    normalized === 'gemini-2.5-pro' ||
    normalized.startsWith('gemini-2.5-pro-') ||
    normalized.startsWith('gemini-1.5-pro')
  ) {
    return 'gemini-4-carbon';
  }

  return trimmed;
}

export function formatModelPrice(pricePerMillion: number): string {
  if (pricePerMillion <= 0) return 'Free';
  if (pricePerMillion < 0.01) return `$${pricePerMillion.toFixed(4)}/1M`;
  return `$${pricePerMillion.toFixed(2)}/1M`;
}

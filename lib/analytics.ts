"use client";

import { getModelTier } from './models';
import type { AIProvider, ModelTier } from './types';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-P374H6F49M';

export function trackEvent(eventName: string, properties?: Record<string, unknown>): void {
  try {
    if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
    window.gtag('event', eventName, properties || {});
  } catch (error) {
    console.error('Error tracking event:', error);
  }
}

export function trackError(
  category: string,
  description: string,
  context?: Record<string, unknown>
): void {
  trackEvent('error', {
    error_category: category,
    error_description: description,
    ...(context || {}),
  });
}

/**
 * @deprecated Page views and sessions are managed automatically by gtag.js in GoogleAnalytics.
 * Retained as a no-op for existing page callers.
 */
export function useSessionTracking(): void {
  // Handled by GoogleAnalytics via gtag('config') and usePathname()
}

export function trackFileUpload(fileFormat: string, fileSize: number): void {
  trackEvent('file_upload', {
    format: fileFormat,
    size: fileSize,
  });
}

export function trackTranslation(
  sourceLanguage: string,
  targetLanguage: string,
  subtitleCount: number,
  model: string
): void {
  trackEvent('translation', {
    source: sourceLanguage,
    target: targetLanguage,
    count: subtitleCount,
    model,
  });
}

export function trackTranslationCompleted(
  sourceLanguage: string,
  targetLanguage: string,
  subtitleCount: number,
  model: string,
  durationMs: number
): void {
  trackEvent('translation_completed', {
    source: sourceLanguage,
    target: targetLanguage,
    count: subtitleCount,
    model,
    duration_ms: durationMs,
  });
}

export function trackTranslationFailed(
  reason: string,
  model: string,
  failedCount: number
): void {
  trackEvent('translation_failed', {
    reason,
    model,
    failed_count: failedCount,
  });
}

export function trackTranslationBlocked(
  reason: 'no_file' | 'no_api_key' | 'invalid_file'
): void {
  trackEvent('translation_blocked', {
    reason,
  });
}

export function trackSampleLoaded(sampleName: string, source?: string): void {
  trackEvent('sample_loaded', {
    sample_name: sampleName,
    ...(source ? { source } : {}),
  });
}

export function trackGuideApiKeyLinkClick(provider: AIProvider, location: string): void {
  trackEvent('guide_api_key_link_click', {
    ai_provider: provider,
    location,
  });
}

export function trackPromoShareClick(
  method: 'native_share' | 'copy_link',
  location: string,
  targetLanguage?: string
): void {
  trackEvent('promo_share_click', {
    method,
    location,
    ...(targetLanguage ? { target_language: targetLanguage } : {}),
  });
}

export function trackGithubOutboundClick(location: string): void {
  trackEvent('github_outbound_click', {
    location,
  });
}

export function trackApiKeySaved(provider: string): void {
  trackEvent('api_key_saved', {
    provider,
  });
}

export function trackCtaClick(location: string, label: string): void {
  trackEvent('cta_click', {
    location,
    label,
  });
}

export function trackTranslateButtonClick(
  sourceLanguage: string,
  targetLanguage: string,
  subtitleCount: number,
  aiProvider: AIProvider,
  model: string,
  modelType?: ModelTier
): void {
  trackEvent('translate_button_click', {
    source: sourceLanguage,
    target: targetLanguage,
    count: subtitleCount,
    ai_provider: aiProvider,
    model,
    model_type: modelType || getModelTier(model, aiProvider),
    provider_model: `${aiProvider}:${model}`,
  });
}

export function trackModelSelection(
  aiProvider: AIProvider,
  previousModel: string,
  newModel: string,
  modelType?: ModelTier
): void {
  trackEvent('model_selection', {
    ai_provider: aiProvider,
    previous_model: previousModel,
    new_model: newModel,
    model_type: modelType || getModelTier(newModel, aiProvider),
    provider_model: `${aiProvider}:${newModel}`,
  });
}

export function trackProviderSwitch(
  previousProvider: AIProvider,
  newProvider: AIProvider,
  previousModel: string,
  newModel: string
): void {
  trackEvent('provider_switch', {
    previous_provider: previousProvider,
    new_provider: newProvider,
    previous_model: previousModel,
    new_model: newModel,
    previous_provider_model: `${previousProvider}:${previousModel}`,
    new_provider_model: `${newProvider}:${newModel}`,
  });
}

export function trackExport(
  format: string,
  subtitleCount: number,
  targetLanguage: string,
  isBilingual: boolean,
  includeCredit?: boolean
): void {
  trackEvent('export', {
    format,
    count: subtitleCount,
    language: targetLanguage,
    bilingual: isBilingual,
    ...(typeof includeCredit === 'boolean' ? { include_credit: includeCredit } : {}),
  });
}

export function trackRetryBatch(batchIndex: number): void {
  trackEvent('retry_batch', {
    batchIndex,
  });
}

export function trackLanguageChange(from: string, to: string): void {
  trackEvent('language_change', {
    from,
    to,
  });
}

export function getGeminiModelType(modelId: string): ModelTier {
  return getModelTier(modelId, 'gemini');
}

export function getOpenRouterModelType(
  modelId: string,
  pricingInfo?: { prompt: number | string; completion: number | string }
): ModelTier {
  if (pricingInfo) {
    const promptVal =
      typeof pricingInfo.prompt === 'number'
        ? pricingInfo.prompt
        : Number.parseFloat(String(pricingInfo.prompt).replace('$', ''));
    const completionVal =
      typeof pricingInfo.completion === 'number'
        ? pricingInfo.completion
        : Number.parseFloat(String(pricingInfo.completion).replace('$', ''));

    if (Number.isFinite(promptVal) && Number.isFinite(completionVal)) {
      return promptVal === 0 && completionVal === 0 ? 'free' : 'paid';
    }
  }

  return getModelTier(modelId, 'openrouter');
}

export function createDetailedModelKey(
  aiProvider: AIProvider,
  modelId: string,
  modelType: ModelTier
): string {
  return `${aiProvider}_${modelType}_${modelId.replace(/[^a-zA-Z0-9]/g, '_')}`;
}

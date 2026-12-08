"use client";

import { useEffect, useRef, useSyncExternalStore } from 'react';
import ReactGA from 'react-ga4';
import {
  getAnalyticsConsent,
  hasAnalyticsConsent,
  subscribeAnalyticsConsent,
  type AnalyticsConsentStatus,
} from './consent';
import { getModelTier } from './models';
import type { AIProvider, ModelTier } from './types';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-P374H6F49M';

let isGAInitialized = false;

/**
 * Initialize Google Analytics (idempotent)
 */
export function initGA(): void {
  try {
    if (typeof window === 'undefined' || isGAInitialized || !hasAnalyticsConsent()) return;
    ReactGA.initialize(GA_MEASUREMENT_ID);
    isGAInitialized = true;
  } catch (error) {
    console.error('Error initializing Google Analytics:', error);
  }
}

export function trackEvent(eventName: string, properties?: Record<string, unknown>): void {
  try {
    if (typeof window === 'undefined' || !hasAnalyticsConsent()) return;
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, properties || {});
    } else if (isGAInitialized) {
      ReactGA.event({
        category: 'User Interaction',
        action: eventName,
        ...(properties || {}),
      });
    }
  } catch (error) {
    console.error('Error tracking event:', error);
  }
}

export function trackError(
  category: string,
  description: string,
  context?: Record<string, unknown>
): void {
  try {
    if (typeof window === 'undefined' || !hasAnalyticsConsent()) return;
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'error', {
        error_category: category,
        error_description: description,
        ...(context || {}),
      });
    } else if (isGAInitialized) {
      ReactGA.event({
        category: 'Error',
        action: category,
        label: description,
        ...(context || {}),
      });
    }
  } catch (error) {
    console.error('Error tracking error event:', error);
  }
}

const getServerConsentSnapshot = (): AnalyticsConsentStatus => 'unset';

/**
 * StrictMode-safe, consent-gated session tracking hook.
 * Only initializes GA and emits session events after the user grants analytics consent.
 */
export function useSessionTracking(): void {
  const consent = useSyncExternalStore(
    subscribeAnalyticsConsent,
    getAnalyticsConsent,
    getServerConsentSnapshot
  );
  const startedRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined' || consent !== 'granted') return;

    initGA();

    if (!startedRef.current) {
      startedRef.current = true;
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'page_view', {
          page_path: window.location.pathname,
        });
      } else if (isGAInitialized) {
        ReactGA.send({ hitType: 'pageview', page: window.location.pathname });
      }
      trackEvent('session_start');
    }

    const startTime = Date.now();
    let hasEnded = false;

    const emitSessionEnd = (fromUnmount: boolean) => {
      if (hasEnded || !hasAnalyticsConsent()) return;
      const durationSeconds = Math.floor((Date.now() - startTime) / 1000);
      // Ignore synthetic React StrictMode dev unmount immediately after mount
      if (fromUnmount && durationSeconds < 1) return;
      hasEnded = true;
      trackEvent('session_end', { duration: durationSeconds });
    };

    const handleBeforeUnload = () => emitSessionEnd(false);
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      emitSessionEnd(true);
    };
  }, [consent]);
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
    timestamp: new Date().toISOString(),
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
    timestamp: new Date().toISOString(),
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
    timestamp: new Date().toISOString(),
  });
}

export function trackExport(
  format: string,
  subtitleCount: number,
  targetLanguage: string,
  isBilingual: boolean
): void {
  trackEvent('export', {
    format,
    count: subtitleCount,
    language: targetLanguage,
    bilingual: isBilingual,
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

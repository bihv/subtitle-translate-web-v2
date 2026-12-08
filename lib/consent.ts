"use client";

export type AnalyticsConsentStatus = "granted" | "denied" | "unset";

export const ANALYTICS_CONSENT_STORAGE_KEY = "subtitleai_analytics_consent";

export const SAVED_API_KEY_STORAGE_KEYS = [
  "gemini_api_key",
  "save_gemini_api_key",
  "openrouter_api_key",
  "save_openrouter_api_key",
] as const;

export const LOCAL_PREFERENCE_STORAGE_KEYS = [
  "ai_provider",
  "gemini_model",
  "openrouter-model",
  "custom_prompt",
  "target_language",
  "theme",
  "subtitle_translator_locale",
] as const;

const consentListeners = new Set<() => void>();
const bannerListeners = new Set<() => void>();
let bannerForceOpen = false;

function notifyConsentListeners(): void {
  consentListeners.forEach((listener) => listener());
}

function notifyBannerListeners(): void {
  bannerListeners.forEach((listener) => listener());
}

function parseConsentValue(value: string | null): AnalyticsConsentStatus {
  if (value === "granted" || value === "denied") {
    return value;
  }
  return "unset";
}

export function getAnalyticsConsent(): AnalyticsConsentStatus {
  if (typeof window === "undefined") return "unset";
  try {
    return parseConsentValue(localStorage.getItem(ANALYTICS_CONSENT_STORAGE_KEY));
  } catch {
    return "unset";
  }
}

export function hasAnalyticsConsent(): boolean {
  return getAnalyticsConsent() === "granted";
}

function clearGoogleAnalyticsCookies(): void {
  if (typeof document === "undefined") return;
  const cookies = document.cookie ? document.cookie.split(";") : [];
  const hostname = typeof window !== "undefined" ? window.location.hostname : "";
  const domainParts = hostname ? hostname.split(".") : [];

  for (const rawCookie of cookies) {
    const name = rawCookie.split("=")[0]?.trim();
    if (!name) continue;
    if (name === "_ga" || name === "_gid" || name === "_gat" || name.startsWith("_ga_")) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
      if (domainParts.length >= 2) {
        const rootDomain = `.${domainParts.slice(-2).join(".")}`;
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${rootDomain}`;
      }
    }
  }
}

export function setAnalyticsConsent(
  status: Exclude<AnalyticsConsentStatus, "unset">,
  _gaMeasurementId?: string
): void {
  void _gaMeasurementId;

  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(ANALYTICS_CONSENT_STORAGE_KEY, status);
    } catch {
      // Ignore restricted storage errors
    }

    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        analytics_storage: status,
      });
    }

    if (status === "denied") {
      clearGoogleAnalyticsCookies();
    }
  }

  bannerForceOpen = false;
  notifyConsentListeners();
  notifyBannerListeners();
}

export function subscribeAnalyticsConsent(listener: () => void): () => void {
  consentListeners.add(listener);

  if (typeof window === "undefined") {
    return () => {
      consentListeners.delete(listener);
    };
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === ANALYTICS_CONSENT_STORAGE_KEY || event.key === null) {
      const nextConsent = getAnalyticsConsent();
      if (
        (nextConsent === "granted" || nextConsent === "denied") &&
        typeof window.gtag === "function"
      ) {
        window.gtag("consent", "update", {
          analytics_storage: nextConsent,
        });
      }
      notifyConsentListeners();
    }
  };

  window.addEventListener("storage", handleStorage);
  return () => {
    consentListeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

export function openAnalyticsConsentBanner(): void {
  bannerForceOpen = true;
  notifyBannerListeners();
}

export function closeAnalyticsConsentBanner(): void {
  bannerForceOpen = false;
  notifyBannerListeners();
}

export function getAnalyticsBannerForceOpen(): boolean {
  return bannerForceOpen;
}

export function subscribeAnalyticsBanner(listener: () => void): () => void {
  bannerListeners.add(listener);
  return () => {
    bannerListeners.delete(listener);
  };
}

/**
 * Remove locally saved API keys (and optionally local preferences) from browser storage.
 */
export function clearLocalAppData(options?: { includePreferences?: boolean }): number {
  if (typeof window === "undefined") return 0;
  let removed = 0;

  const keysToRemove: string[] = [...SAVED_API_KEY_STORAGE_KEYS];
  if (options?.includePreferences) {
    keysToRemove.push(...LOCAL_PREFERENCE_STORAGE_KEYS);
  }

  try {
    for (const key of keysToRemove) {
      if (localStorage.getItem(key) !== null) {
        localStorage.removeItem(key);
        removed += 1;
      }
    }
  } catch {
    // Ignore storage access errors
  }

  return removed;
}

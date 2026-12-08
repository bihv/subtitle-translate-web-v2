"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import {
  BatchTranslator,
  BatchEngineStatus,
  generateTranslationSuggestion,
  retrySingleItem,
  calculateDynamicBatchSize,
} from "@/lib/batchTranslator";
import {
  getApiKey as getGeminiModuleKey,
  getModel as getGeminiModuleModel,
  setApiKey as setGeminiModuleKey,
  setModel as setGeminiModuleModel,
} from "@/lib/geminiApi";
import {
  getOpenRouterApiKey as getOpenRouterModuleKey,
  getOpenRouterModel as getOpenRouterModuleModel,
  getOpenRouterModels,
  setOpenRouterApiKey as setOpenRouterModuleKey,
  setOpenRouterModel as setOpenRouterModuleModel,
} from "@/lib/openrouterApi";
import {
  GEMINI_MODELS,
  OPENROUTER_FALLBACK_MODELS,
  getModelTier,
  normalizeGeminiModelId,
} from "@/lib/models";
import {
  detectSubtitleFormat,
  exportSubtitles,
  parseSubtitle,
} from "@/lib/subtitleUtils";
import {
  trackError,
  trackEvent,
  trackExport,
  trackFileUpload,
  trackModelSelection,
  trackProviderSwitch,
  trackTranslateButtonClick,
  trackTranslation,
  getOpenRouterModelType,
} from "@/lib/analytics";
import type {
  AIProvider,
  BatchProgress,
  FailedBatchInfo,
  OpenRouterModel,
  SubtitleFormat,
  SubtitleItem,
} from "@/lib/types";
import { useI18n } from "@/lib/i18n/I18nContext";

const STORAGE_KEYS = {
  aiProvider: "ai_provider",
  geminiApiKey: "gemini_api_key",
  saveGeminiApiKey: "save_gemini_api_key",
  geminiModel: "gemini_model",
  openRouterApiKey: "openrouter_api_key",
  saveOpenRouterApiKey: "save_openrouter_api_key",
  openRouterModel: "openrouter-model",
  customPrompt: "custom_prompt",
  targetLanguage: "target_language",
} as const;

const INITIAL_PROGRESS: BatchProgress = {
  completedItems: 0,
  totalItems: 0,
  completedBatches: 0,
  totalBatches: 0,
  currentBatchSize: 10,
  percentage: 0,
  failedItems: 0,
};

export interface UseSubtitleTranslationResult {
  // Provider & Model & Key state
  aiProvider: AIProvider;
  setAiProvider: (provider: AIProvider) => void;
  geminiApiKey: string;
  openRouterApiKey: string;
  activeApiKey: string;
  hasActiveApiKey: boolean;
  handleApiKeyChange: (key: string) => void;
  geminiModel: string;
  openRouterModel: string;
  activeModel: string;
  activeModelDisplayName: string;
  handleModelChange: (modelId: string) => void;
  openRouterModels: OpenRouterModel[];
  isLoadingOpenRouterModels: boolean;

  // File & Subtitles
  file: File | null;
  fileName: string;
  subtitleFormat: SubtitleFormat;
  subtitles: SubtitleItem[];
  currentPlayingSubtitleId: number | null;
  setCurrentPlayingSubtitleId: (id: number | null) => void;
  processFile: (file: File) => Promise<boolean>;
  clearFile: () => void;

  // Translation settings
  targetLanguage: string;
  setTargetLanguage: (lang: string) => void;
  customPrompt: string;
  setCustomPrompt: (prompt: string) => void;
  resetCustomPrompt: () => void;
  effectivePrompt: string;

  // Engine status & progress
  engineStatus: BatchEngineStatus;
  translating: boolean;
  isPaused: boolean;
  progress: BatchProgress;
  batchSize: number;
  failedBatches: FailedBatchInfo[];
  validationError: string | null;
  setValidationError: (error: string | null) => void;
  translationError: string | null;
  setTranslationError: (error: string | null) => void;
  needsProviderSetup: boolean;
  dismissProviderPrompt: () => void;

  // Actions
  startTranslation: () => Promise<boolean>;
  pauseTranslation: () => void;
  resumeTranslation: () => void;
  togglePauseResume: () => void;
  stopTranslation: () => void;
  retryBatch: (batchIndex: number) => Promise<void>;
  retryAllFailedBatches: () => Promise<void>;
  retrySingleSubtitle: (id: number) => Promise<void>;
  updateSubtitleTranslation: (id: number, translatedText: string) => void;
  suggestTranslation: (
    id: number,
    originalText: string,
    currentTranslation: string
  ) => Promise<string[]>;
  exportFile: (format: SubtitleFormat | "original", bilingual: boolean) => string | null;
}

function readStorage(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function useSubtitleTranslation(): UseSubtitleTranslationResult {
  const { t, formatParams } = useI18n();

  // Provider / Keys / Models (lazily initialized on client; SubtitleTranslator gates SSR render via useSyncExternalStore)
  const [aiProvider, setAiProviderState] = useState<AIProvider>(() => {
    const saved = readStorage(STORAGE_KEYS.aiProvider);
    return saved === "openrouter" ? "openrouter" : "gemini";
  });
  const [geminiApiKey, setGeminiApiKey] = useState<string>(
    () => readStorage(STORAGE_KEYS.geminiApiKey) || getGeminiModuleKey()
  );
  const [openRouterApiKey, setOpenRouterApiKey] = useState<string>(
    () => readStorage(STORAGE_KEYS.openRouterApiKey) || getOpenRouterModuleKey()
  );
  const [geminiModel, setGeminiModel] = useState<string>(() =>
    normalizeGeminiModelId(readStorage(STORAGE_KEYS.geminiModel) || getGeminiModuleModel())
  );
  const [openRouterModel, setOpenRouterModel] = useState<string>(
    () => readStorage(STORAGE_KEYS.openRouterModel) || getOpenRouterModuleModel()
  );
  const [openRouterModels, setOpenRouterModels] = useState<OpenRouterModel[]>(
    OPENROUTER_FALLBACK_MODELS
  );
  const [openRouterLoaded, setOpenRouterLoaded] = useState<boolean>(false);

  // File & Subtitles
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [subtitleFormat, setSubtitleFormat] = useState<SubtitleFormat>("srt");
  const [subtitles, setSubtitles] = useState<SubtitleItem[]>([]);
  const [currentPlayingSubtitleId, setCurrentPlayingSubtitleId] = useState<number | null>(null);

  // Settings
  const [targetLanguage, setTargetLanguageState] = useState<string>(
    () => readStorage(STORAGE_KEYS.targetLanguage) || "Vietnamese"
  );
  const [customPrompt, setCustomPrompt] = useState<string>(
    () => readStorage(STORAGE_KEYS.customPrompt) || ""
  );

  // Translation runtime state
  const [engineStatus, setEngineStatus] = useState<BatchEngineStatus>("idle");
  const [progress, setProgress] = useState<BatchProgress>(INITIAL_PROGRESS);
  const [batchSize, setBatchSize] = useState<number>(10);
  const [failedBatches, setFailedBatches] = useState<FailedBatchInfo[]>([]);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [translationError, setTranslationError] = useState<string | null>(null);
  const [needsProviderSetup, setNeedsProviderSetup] = useState<boolean>(false);

  const translatorRef = useRef<BatchTranslator | null>(null);
  const subtitlesRef = useRef<SubtitleItem[]>(subtitles);

  useEffect(() => {
    subtitlesRef.current = subtitles;
  }, [subtitles]);

  // Sync initial keys/models to API modules without mutating React state in effect
  useEffect(() => {
    if (geminiApiKey) setGeminiModuleKey(geminiApiKey);
    if (openRouterApiKey) setOpenRouterModuleKey(openRouterApiKey);
    if (geminiModel) setGeminiModuleModel(geminiModel);
    if (openRouterModel) setOpenRouterModuleModel(openRouterModel);
  }, [geminiApiKey, openRouterApiKey, geminiModel, openRouterModel]);

  // Persist custom prompt with debounce
  useEffect(() => {
    if (typeof window === "undefined") return;
    const timer = setTimeout(() => {
      try {
        if (customPrompt.trim()) {
          localStorage.setItem(STORAGE_KEYS.customPrompt, customPrompt);
        } else {
          localStorage.removeItem(STORAGE_KEYS.customPrompt);
        }
      } catch {
        // Ignore storage errors
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [customPrompt]);

  // Fetch OpenRouter models when OpenRouter is selected
  useEffect(() => {
    if (aiProvider !== "openrouter" || openRouterLoaded) return;
    let cancelled = false;

    getOpenRouterModels()
      .then((models) => {
        if (!cancelled && models.length > 0) {
          setOpenRouterModels(models);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch OpenRouter models:", error);
      })
      .finally(() => {
        if (!cancelled) {
          setOpenRouterLoaded(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [aiProvider, openRouterLoaded]);

  const isLoadingOpenRouterModels = aiProvider === "openrouter" && !openRouterLoaded;

  // Abort active translation on unmount
  useEffect(() => {
    return () => {
      translatorRef.current?.abort();
    };
  }, []);

  const activeApiKey = aiProvider === "gemini" ? geminiApiKey : openRouterApiKey;
  const hasActiveApiKey = Boolean(activeApiKey.trim());
  const activeModel = aiProvider === "gemini" ? geminiModel : openRouterModel;

  const activeModelDisplayName = useMemo(() => {
    if (aiProvider === "gemini") {
      return GEMINI_MODELS.find((m) => m.id === geminiModel)?.name || geminiModel;
    }
    return openRouterModels.find((m) => m.id === openRouterModel)?.name || openRouterModel;
  }, [aiProvider, geminiModel, openRouterModel, openRouterModels]);

  const effectivePrompt = useMemo(() => {
    if (customPrompt.trim()) return customPrompt;
    return formatParams(t("translationSettings.customPromptDefault"), {
      language: targetLanguage,
    });
  }, [customPrompt, formatParams, t, targetLanguage]);

  const setAiProvider = useCallback(
    (provider: AIProvider) => {
      if (provider !== aiProvider) {
        const prevModel = aiProvider === "gemini" ? geminiModel : openRouterModel;
        const nextModel = provider === "gemini" ? geminiModel : openRouterModel;
        trackProviderSwitch(aiProvider, provider, prevModel, nextModel);
      }
      setAiProviderState(provider);
      setValidationError(null);
      setNeedsProviderSetup(false);
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(STORAGE_KEYS.aiProvider, provider);
        } catch {
          // Ignore
        }
      }
    },
    [aiProvider, geminiModel, openRouterModel]
  );

  const handleApiKeyChange = useCallback(
    (key: string) => {
      const trimmed = key.trim();
      if (aiProvider === "gemini") {
        setGeminiApiKey(trimmed);
        setGeminiModuleKey(trimmed);
      } else {
        setOpenRouterApiKey(trimmed);
        setOpenRouterModuleKey(trimmed);
      }

      if (trimmed) {
        setValidationError(null);
        setNeedsProviderSetup(false);
      }
    },
    [aiProvider]
  );

  const handleModelChange = useCallback(
    (modelId: string) => {
      if (aiProvider === "gemini") {
        if (geminiModel !== modelId) {
          trackModelSelection("gemini", geminiModel, modelId, getModelTier(modelId, "gemini"));
        }
        setGeminiModel(modelId);
        setGeminiModuleModel(modelId);
      } else {
        if (openRouterModel !== modelId) {
          const found = openRouterModels.find((m) => m.id === modelId);
          trackModelSelection(
            "openrouter",
            openRouterModel,
            modelId,
            getOpenRouterModelType(modelId, found?.pricing)
          );
        }
        setOpenRouterModel(modelId);
        setOpenRouterModuleModel(modelId);
      }
    },
    [aiProvider, geminiModel, openRouterModel, openRouterModels]
  );

  const setTargetLanguage = useCallback((lang: string) => {
    setTargetLanguageState(lang);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(STORAGE_KEYS.targetLanguage, lang);
      } catch {
        // Ignore
      }
    }
  }, []);

  const resetCustomPrompt = useCallback(() => {
    setCustomPrompt("");
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem(STORAGE_KEYS.customPrompt);
      } catch {
        // Ignore
      }
    }
  }, []);

  const processFile = useCallback(
    async (selectedFile: File): Promise<boolean> => {
      try {
        const content = await selectedFile.text();
        const format = detectSubtitleFormat(content, selectedFile.name);
        if (!format) {
          setValidationError(t("fileUpload.invalidFormat"));
          return false;
        }

        const parsed = parseSubtitle(content, format);
        if (!parsed || parsed.length === 0) {
          setValidationError(t("fileUpload.invalidFormat"));
          return false;
        }

        const items: SubtitleItem[] = parsed.map((sub, index) => ({
          ...sub,
          id: index + 1,
          translatedText: "",
          status: "pending",
          error: undefined,
        }));

        const resolvedBatchSize = calculateDynamicBatchSize(items);

        setFile(selectedFile);
        setFileName(selectedFile.name);
        setSubtitleFormat(format);
        setSubtitles(items);
        setBatchSize(resolvedBatchSize);
        setProgress({
          ...INITIAL_PROGRESS,
          totalItems: items.length,
          currentBatchSize: resolvedBatchSize,
        });
        setFailedBatches([]);
        setEngineStatus("idle");
        setValidationError(null);
        setTranslationError(null);
        setCurrentPlayingSubtitleId(null);

        trackFileUpload(format, selectedFile.size);
        return true;
      } catch (error) {
        console.error("Failed to parse subtitle file:", error);
        setValidationError(t("fileUpload.errorReadingFile"));
        trackError(
          "file_parsing",
          error instanceof Error ? error.message : String(error)
        );
        return false;
      }
    },
    [t]
  );

  const clearFile = useCallback(() => {
    translatorRef.current?.abort();
    setFile(null);
    setFileName("");
    setSubtitles([]);
    setProgress(INITIAL_PROGRESS);
    setFailedBatches([]);
    setEngineStatus("idle");
    setValidationError(null);
    setTranslationError(null);
    setCurrentPlayingSubtitleId(null);
  }, []);

  const dismissProviderPrompt = useCallback(() => {
    setNeedsProviderSetup(false);
  }, []);

  const mergeSubtitleItem = useCallback((updatedItem: SubtitleItem) => {
    setSubtitles((prev) => {
      const fastIdx = updatedItem.id - 1;
      const idx =
        fastIdx >= 0 && fastIdx < prev.length && prev[fastIdx]?.id === updatedItem.id
          ? fastIdx
          : prev.findIndex((item) => item.id === updatedItem.id);
      if (idx === -1) return prev;
      const next = [...prev];
      next[idx] = { ...updatedItem };
      subtitlesRef.current = next;
      return next;
    });
  }, []);

  const mergeBatchItems = useCallback((updatedBatchItems: SubtitleItem[]) => {
    if (updatedBatchItems.length === 0) return;
    const byId = new Map(updatedBatchItems.map((item) => [item.id, item]));
    setSubtitles((prev) => {
      const next = prev.map((item) => {
        const updated = byId.get(item.id);
        return updated ? { ...updated } : item;
      });
      subtitlesRef.current = next;
      return next;
    });
  }, []);

  const startTranslation = useCallback(async (): Promise<boolean> => {
    if (subtitlesRef.current.length === 0) {
      setValidationError(t("errors.fileRequired"));
      return false;
    }

    if (!activeApiKey.trim()) {
      setNeedsProviderSetup(true);
      setValidationError(t("workflow.connectProviderPrompt"));
      return false;
    }

    setValidationError(null);
    setTranslationError(null);
    setNeedsProviderSetup(false);

    const preparedSubtitles: SubtitleItem[] = subtitlesRef.current.map((item) => ({
      ...item,
      translatedText: "",
      status: "pending",
      error: undefined,
    }));

    const resolvedBatchSize = calculateDynamicBatchSize(preparedSubtitles);
    subtitlesRef.current = preparedSubtitles;
    setSubtitles(preparedSubtitles);
    setFailedBatches([]);
    setBatchSize(resolvedBatchSize);
    setProgress({
      completedItems: 0,
      totalItems: preparedSubtitles.length,
      completedBatches: 0,
      totalBatches: Math.ceil(preparedSubtitles.length / resolvedBatchSize),
      currentBatchSize: resolvedBatchSize,
      percentage: 0,
      failedItems: 0,
    });

    const foundOpenRouterModel =
      aiProvider === "openrouter"
        ? openRouterModels.find((m) => m.id === openRouterModel)
        : undefined;
    const modelTier =
      aiProvider === "gemini"
        ? getModelTier(geminiModel, "gemini")
        : getOpenRouterModelType(openRouterModel, foundOpenRouterModel?.pricing);

    trackTranslateButtonClick(
      "auto",
      targetLanguage,
      preparedSubtitles.length,
      aiProvider,
      activeModel,
      modelTier
    );
    trackTranslation("auto", targetLanguage, preparedSubtitles.length, activeModel);

    const translator = new BatchTranslator(
      {
        provider: aiProvider,
        model: activeModel,
        apiKey: activeApiKey,
        batchSize: resolvedBatchSize,
        concurrentBatches: 2,
        retryCount: 2,
        contextWindow: 3,
      },
      {
        onStatusChange: (status) => {
          setEngineStatus(status);
        },
        onProgress: (nextProgress) => {
          setProgress(nextProgress);
        },
        onBatchStart: (_batchIndex, batchItems) => {
          mergeBatchItems(batchItems);
        },
        onBatchItemResult: (_batchIndex, _itemOffset, item) => {
          mergeSubtitleItem(item);
        },
        onBatchResult: (_batchIndex, batchItems) => {
          mergeBatchItems(batchItems);
          if (translatorRef.current) {
            setFailedBatches(translatorRef.current.getFailedBatches());
          }
        },
        onError: (failure) => {
          trackError("translation_batch", failure.error, {
            batchIndex: failure.batchIndex,
            batchSize: failure.batchSize,
            provider: aiProvider,
            model: activeModel,
            targetLanguage,
          });
          if (translatorRef.current) {
            setFailedBatches(translatorRef.current.getFailedBatches());
          }
        },
        onComplete: ({ items, failedBatches: finalFailedBatches }) => {
          subtitlesRef.current = items;
          setSubtitles(items);
          setFailedBatches(finalFailedBatches);
        },
      }
    );

    translatorRef.current = translator;

    try {
      await translator.start({
        subtitles: preparedSubtitles,
        targetLanguage,
        prompt: effectivePrompt,
      });
      return true;
    } catch (error) {
      const message = error instanceof Error ? error.message : t("apiError.unknownError");
      setTranslationError(message);
      trackError("translation_process", message, {
        provider: aiProvider,
        model: activeModel,
      });
      return false;
    }
  }, [
    activeApiKey,
    activeModel,
    aiProvider,
    effectivePrompt,
    geminiModel,
    mergeBatchItems,
    mergeSubtitleItem,
    openRouterModel,
    openRouterModels,
    t,
    targetLanguage,
  ]);

  const pauseTranslation = useCallback(() => {
    translatorRef.current?.pause();
  }, []);

  const resumeTranslation = useCallback(() => {
    translatorRef.current?.resume();
  }, []);

  const togglePauseResume = useCallback(() => {
    const status = translatorRef.current?.getStatus();
    if (status === "paused") {
      translatorRef.current?.resume();
    } else if (status === "running") {
      translatorRef.current?.pause();
    }
  }, []);

  const stopTranslation = useCallback(() => {
    translatorRef.current?.abort();
  }, []);

  const retryBatch = useCallback(
    async (batchIndex: number) => {
      if (!activeApiKey.trim()) {
        setNeedsProviderSetup(true);
        setValidationError(t("workflow.connectProviderPrompt"));
        return;
      }

      if (translatorRef.current) {
        translatorRef.current.updateConfig({
          provider: aiProvider,
          model: activeModel,
          apiKey: activeApiKey,
        });
        await translatorRef.current.retryBatch(batchIndex);
        setFailedBatches(translatorRef.current.getFailedBatches());
        trackEventOrLogRetry(batchIndex);
      }
    },
    [activeApiKey, activeModel, aiProvider, t]
  );

  const retryAllFailedBatches = useCallback(async () => {
    if (!activeApiKey.trim()) {
      setNeedsProviderSetup(true);
      setValidationError(t("workflow.connectProviderPrompt"));
      return;
    }
    if (translatorRef.current) {
      translatorRef.current.updateConfig({
        provider: aiProvider,
        model: activeModel,
        apiKey: activeApiKey,
      });
      await translatorRef.current.retryAllFailedBatches();
      setFailedBatches(translatorRef.current.getFailedBatches());
    }
  }, [activeApiKey, activeModel, aiProvider, t]);

  const retrySingleSubtitle = useCallback(
    async (id: number) => {
      if (!activeApiKey.trim()) {
        setNeedsProviderSetup(true);
        setValidationError(t("workflow.connectProviderPrompt"));
        return;
      }

      const currentItems = subtitlesRef.current;
      const idx = currentItems.findIndex((s) => s.id === id);
      if (idx === -1) return;

      const targetItem = currentItems[idx];
      const contextSlice = currentItems
        .slice(Math.max(0, idx - 3), idx)
        .filter((s) => s.status === "translated" && s.translatedText?.trim());
      const context = contextSlice
        .map((s) => `"${s.text}" -> "${s.translatedText}"`)
        .join("\n");

      setSubtitles((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status: "translating", error: undefined } : item
        )
      );

      try {
        const updatedItem = await retrySingleItem(targetItem, {
          targetLanguage,
          prompt: effectivePrompt,
          context,
          provider: aiProvider,
          model: activeModel,
          apiKey: activeApiKey,
        });

        setSubtitles((prev) =>
          prev.map((item) => (item.id === id ? updatedItem : item))
        );

        if (updatedItem.status === "translated") {
          setFailedBatches((prev) =>
            prev
              .map((batch) => ({
                ...batch,
                items: batch.items.map((item) => (item.id === id ? updatedItem : item)),
              }))
              .filter((batch) => batch.items.some((item) => item.status === "error"))
          );
        }
      } catch (error) {
        const message = error instanceof Error ? error.message : t("apiError.unknownError");
        setSubtitles((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, status: "error", error: message } : item
          )
        );
        trackError("retry_subtitle", message, { subtitleId: id });
      }
    },
    [activeApiKey, activeModel, aiProvider, effectivePrompt, t, targetLanguage]
  );

  const updateSubtitleTranslation = useCallback((id: number, translatedText: string) => {
    setSubtitles((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, translatedText, status: "translated", error: undefined }
          : item
      )
    );
    setFailedBatches((prev) =>
      prev
        .map((batch) => ({
          ...batch,
          items: batch.items.map((item) =>
            item.id === id
              ? { ...item, translatedText, status: "translated" as const, error: undefined }
              : item
          ),
        }))
        .filter((batch) => batch.items.some((item) => item.status === "error"))
    );
  }, []);

  const suggestTranslation = useCallback(
    async (
      _id: number,
      originalText: string,
      currentTranslation: string
    ): Promise<string[]> => {
      if (!activeApiKey.trim()) {
        setNeedsProviderSetup(true);
        setValidationError(t("workflow.connectProviderPrompt"));
        throw new Error(t("errors.apiKeyRequired"));
      }

      const stylePrompts = [
        `Translate this subtitle naturally into everyday spoken ${targetLanguage}, keeping it concise and natural.${
          currentTranslation ? ` Current draft: "${currentTranslation}". Offer a fresh alternative.` : ""
        }`,
        `Translate this subtitle accurately into formal, standard ${targetLanguage} using precise terminology.${
          currentTranslation ? ` Current draft: "${currentTranslation}". Offer a refined alternative.` : ""
        }`,
        `Translate this subtitle expressively into vivid, idiomatic ${targetLanguage} capturing the emotion and tone.${
          currentTranslation ? ` Current draft: "${currentTranslation}". Offer a creative alternative.` : ""
        }`,
      ];

      const results = await Promise.allSettled(
        stylePrompts.map((stylePrompt) =>
          generateTranslationSuggestion(originalText, {
            targetLanguage,
            stylePrompt,
            provider: aiProvider,
            model: activeModel,
            apiKey: activeApiKey,
          })
        )
      );

      const resolved = results.map((res) => {
        if (res.status === "fulfilled" && !res.value.error && res.value.text.trim()) {
          return res.value.text.trim();
        }
        return "";
      });

      const hasAnySuccess = resolved.some((text) => text.length > 0);
      if (!hasAnySuccess) {
        const firstErr = results.find(
          (res) => res.status === "fulfilled" && res.value.error
        );
        const errMessage =
          firstErr && firstErr.status === "fulfilled"
            ? firstErr.value.error
            : t("errors.translationSuggestionFailed");
        throw new Error(errMessage || t("errors.translationSuggestionFailed"));
      }

      const fallback = currentTranslation || originalText;
      return resolved.map((text) => text || fallback);
    },
    [activeApiKey, activeModel, aiProvider, t, targetLanguage]
  );

  const exportFile = useCallback(
    (format: SubtitleFormat | "original", bilingual: boolean): string | null => {
      const currentItems = subtitlesRef.current;
      if (currentItems.length === 0 || !fileName) return null;

      const resolvedFormat: SubtitleFormat = format === "original" ? subtitleFormat : format;
      const exportedName = exportSubtitles(currentItems, {
        format: resolvedFormat,
        fileName,
        targetLanguage,
        bilingual,
      });

      trackExport(resolvedFormat, currentItems.length, targetLanguage, bilingual);
      return exportedName;
    },
    [fileName, subtitleFormat, targetLanguage]
  );

  const translating = engineStatus === "running" || engineStatus === "paused";
  const isPaused = engineStatus === "paused";

  return {
    aiProvider,
    setAiProvider,
    geminiApiKey,
    openRouterApiKey,
    activeApiKey,
    hasActiveApiKey,
    handleApiKeyChange,
    geminiModel,
    openRouterModel,
    activeModel,
    activeModelDisplayName,
    handleModelChange,
    openRouterModels,
    isLoadingOpenRouterModels,

    file,
    fileName,
    subtitleFormat,
    subtitles,
    currentPlayingSubtitleId,
    setCurrentPlayingSubtitleId,
    processFile,
    clearFile,

    targetLanguage,
    setTargetLanguage,
    customPrompt,
    setCustomPrompt,
    resetCustomPrompt,
    effectivePrompt,

    engineStatus,
    translating,
    isPaused,
    progress,
    batchSize,
    failedBatches,
    validationError,
    setValidationError,
    translationError,
    setTranslationError,
    needsProviderSetup,
    dismissProviderPrompt,

    startTranslation,
    pauseTranslation,
    resumeTranslation,
    togglePauseResume,
    stopTranslation,
    retryBatch,
    retryAllFailedBatches,
    retrySingleSubtitle,
    updateSubtitleTranslation,
    suggestTranslation,
    exportFile,
  };
}

function trackEventOrLogRetry(batchIndex: number) {
  trackEvent("retry_batch", { batchIndex });
}

"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  BookOpen,
  Download,
  Edit,
  FileType,
  HelpCircle,
  Key,
  Keyboard,
  Languages,
  LifeBuoy,
  Menu,
  MessageSquareMore,
  MonitorPlay,
  MousePointerClick,
  PauseCircle,
  Play,
  Printer,
  RotateCw,
  Search,
  ShieldCheck,
  Sparkles,
  StopCircle,
  UploadCloud,
  AlertTriangle,
  CheckCircle2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/lib/i18n/I18nContext";
import { useSessionTracking } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { GuideCallout } from "@/components/guide/GuideCallout";
import { CopyablePromptBlock } from "@/components/guide/CopyablePromptBlock";
import { GuideAccordion } from "@/components/guide/GuideAccordion";
import { KbdBadge } from "@/components/guide/KbdBadge";
import {
  GuideTocList,
  MobileTocDrawer,
  type GuideTocItem,
} from "@/components/guide/GuideToc";
import {
  GuideSectionHeader,
  GuideStepList,
} from "@/components/guide/GuideSectionPrimitives";

const ALL_SECTION_IDS = [
  "introduction",
  "getting-started",
  "uploading-subtitles",
  "translation-settings",
  "translating-process",
  "editing-subtitles",
  "exporting-subtitles",
  "shortcuts-privacy",
  "troubleshooting",
  "faq",
  "help-feedback",
] as const;

type SectionId = (typeof ALL_SECTION_IDS)[number];

function matchesSearch(haystack: string, rawQuery: string): boolean {
  const normalized = rawQuery.trim().toLowerCase();
  if (!normalized) return true;
  const target = haystack.toLowerCase();
  if (target.includes(normalized)) return true;
  const tokens = normalized.split(/\s+/).filter(Boolean);
  return tokens.length > 1 && tokens.every((token) => target.includes(token));
}

export default function GuidePageClient() {
  const { locale, t } = useI18n();
  const [activeId, setActiveId] = useState<string>("introduction");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaqs, setOpenFaqs] = useState<Record<number, boolean>>({});
  const [openIssues, setOpenIssues] = useState<Record<number, boolean>>({});

  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileDrawerTriggerRef = useRef<HTMLButtonElement>(null);

  useSessionTracking();

  const geminiFeatures = useMemo(
    () =>
      t("guide.geminiProviderFeatures")
        .split("|")
        .map((item) => item.trim())
        .filter(Boolean),
    [t]
  );

  const openrouterFeatures = useMemo(
    () =>
      t("guide.openrouterProviderFeatures")
        .split("|")
        .map((item) => item.trim())
        .filter(Boolean),
    [t]
  );

  const geminiKeySteps = useMemo(
    () => [
      t("guide.apiKeyStep1"),
      t("guide.apiKeyStep2"),
      t("guide.apiKeyStep3"),
      t("guide.apiKeyStep4"),
    ],
    [t]
  );

  const openrouterSteps = useMemo(
    () => [
      t("guide.openrouterStep1"),
      t("guide.openrouterStep2"),
      t("guide.openrouterStep3"),
      t("guide.openrouterStep4"),
      t("guide.openrouterStep5"),
    ],
    [t]
  );

  const geminiModels = useMemo(
    () => [
      {
        name: t("guide.modelGemma31bName"),
        meta: t("guide.modelGemma31bMeta"),
        desc: t("guide.modelGemma31bDesc"),
        highlight: true,
      },
      {
        name: t("guide.modelGemma26bName"),
        meta: t("guide.modelGemma26bMeta"),
        desc: t("guide.modelGemma26bDesc"),
        highlight: false,
      },
      {
        name: t("guide.modelGemini38FlashName"),
        meta: t("guide.modelGemini38FlashMeta"),
        desc: t("guide.modelGemini38FlashDesc"),
        highlight: false,
      },
      {
        name: t("guide.modelGemini31FlashLiteName"),
        meta: t("guide.modelGemini31FlashLiteMeta"),
        desc: t("guide.modelGemini31FlashLiteDesc"),
        highlight: false,
      },
      {
        name: t("guide.modelGemini4HydrogenName"),
        meta: t("guide.modelGemini4HydrogenMeta"),
        desc: t("guide.modelGemini4HydrogenDesc"),
        highlight: false,
      },
      {
        name: t("guide.modelGemini4NeonName"),
        meta: t("guide.modelGemini4NeonMeta"),
        desc: t("guide.modelGemini4NeonDesc"),
        highlight: false,
      },
      {
        name: t("guide.modelGemini4CarbonName"),
        meta: t("guide.modelGemini4CarbonMeta"),
        desc: t("guide.modelGemini4CarbonDesc"),
        highlight: false,
      },
    ],
    [t]
  );

  const shortcutsList = useMemo(
    () => [
      {
        action: t("guide.shortcutThemeTitle"),
        keys: t("guide.shortcutThemeKeys"),
        scope: t("guide.shortcutThemeScope"),
      },
      {
        action: t("guide.shortcutGuideSearchTitle"),
        keys: t("guide.shortcutGuideSearchKeys"),
        scope: t("guide.shortcutGuideSearchScope"),
      },
      {
        action: t("guide.shortcutApiKeyTitle"),
        keys: t("guide.shortcutApiKeyKeys"),
        scope: t("guide.shortcutApiKeyScope"),
      },
      {
        action: t("guide.shortcutInlineEditTitle"),
        keys: t("guide.shortcutInlineEditKeys"),
        scope: t("guide.shortcutInlineEditScope"),
      },
      {
        action: t("guide.shortcutCustomModelTitle"),
        keys: t("guide.shortcutCustomModelKeys"),
        scope: t("guide.shortcutCustomModelScope"),
      },
      {
        action: t("guide.shortcutDropdownTitle"),
        keys: t("guide.shortcutDropdownKeys"),
        scope: t("guide.shortcutDropdownScope"),
      },
      {
        action: t("guide.shortcutDismissTitle"),
        keys: t("guide.shortcutDismissKeys"),
        scope: t("guide.shortcutDismissScope"),
      },
    ],
    [t]
  );

  const troubleshootingItems = useMemo(
    () => [
      {
        index: 1,
        id: "issue-1",
        title: t("guide.issue1Title"),
        searchText: `${t("guide.issue1Title")} ${t("guide.issue1Solution")}`,
        content: <p>{t("guide.issue1Solution")}</p>,
      },
      {
        index: 2,
        id: "issue-2",
        title: t("guide.issue2Title"),
        searchText: `${t("guide.issue2Title")} ${t("guide.issue2Solution")}`,
        content: <p>{t("guide.issue2Solution")}</p>,
      },
      {
        index: 3,
        id: "issue-3",
        title: t("guide.openrouterCreditsIssueTitle"),
        searchText: [
          t("guide.openrouterCreditsIssueTitle"),
          t("guide.openrouterCreditsDescription"),
          t("guide.openrouterCreditsSolution1"),
          t("guide.openrouterCreditsSolution2"),
          t("guide.openrouterCreditsSolution3"),
          t("guide.openrouterCreditsSolution4"),
        ].join(" "),
        content: (
          <div className="space-y-2">
            <p>{t("guide.openrouterCreditsDescription")}</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>{t("guide.openrouterCreditsSolution1")}</li>
              <li>{t("guide.openrouterCreditsSolution2")}</li>
              <li>{t("guide.openrouterCreditsSolution3")}</li>
              <li>{t("guide.openrouterCreditsSolution4")}</li>
            </ul>
          </div>
        ),
      },
      {
        index: 4,
        id: "issue-4",
        title: t("guide.issue3Title"),
        searchText: `${t("guide.issue3Title")} ${t("guide.issue3Solution")}`,
        content: <p>{t("guide.issue3Solution")}</p>,
      },
      {
        index: 5,
        id: "issue-5",
        title: t("guide.issue4Title"),
        searchText: `${t("guide.issue4Title")} ${t("guide.issue4Solution")}`,
        content: <p>{t("guide.issue4Solution")}</p>,
      },
      {
        index: 6,
        id: "issue-6",
        title: t("guide.issue5Title"),
        searchText: `${t("guide.issue5Title")} ${t("guide.issue5Solution")}`,
        content: <p>{t("guide.issue5Solution")}</p>,
      },
    ],
    [t]
  );

  const faqItems = useMemo(
    () => [
      {
        index: 1,
        id: "faq-1",
        question: t("guide.faq1Question"),
        searchText: `${t("guide.faq1Question")} ${t("guide.faq1Answer")}`,
        content: <p>{t("guide.faq1Answer")}</p>,
      },
      {
        index: 2,
        id: "faq-2",
        question: t("guide.faq2Question"),
        searchText: `${t("guide.faq2Question")} ${t("guide.faq2Answer")}`,
        content: <p>{t("guide.faq2Answer")}</p>,
      },
      {
        index: 3,
        id: "faq-3",
        question: t("guide.faq3Question"),
        searchText: [
          t("guide.faq3Question"),
          t("guide.geminiProviderTitle"),
          t("guide.faq3AnswerGemini"),
          t("guide.openrouterProviderTitle"),
          t("guide.faq3AnswerOpenRouter"),
        ].join(" "),
        content: (
          <div className="space-y-2">
            <p>
              <strong className="text-foreground">
                {t("guide.geminiProviderTitle")}:
              </strong>{" "}
              {t("guide.faq3AnswerGemini")}
            </p>
            <p>
              <strong className="text-foreground">
                {t("guide.openrouterProviderTitle")}:
              </strong>{" "}
              {t("guide.faq3AnswerOpenRouter")}
            </p>
          </div>
        ),
      },
      {
        index: 4,
        id: "faq-4",
        question: t("guide.faq4Question"),
        searchText: `${t("guide.faq4Question")} ${t("guide.faq4Answer")}`,
        content: <p>{t("guide.faq4Answer")}</p>,
      },
      {
        index: 5,
        id: "faq-5",
        question: t("guide.faq5Question"),
        searchText: `${t("guide.faq5Question")} ${t("guide.faq5Answer")}`,
        content: <p>{t("guide.faq5Answer")}</p>,
      },
      {
        index: 6,
        id: "faq-6",
        question: t("guide.faq6Question"),
        searchText: `${t("guide.faq6Question")} ${t("guide.faq6Answer")}`,
        content: <p>{t("guide.faq6Answer")}</p>,
      },
      {
        index: 7,
        id: "faq-7",
        question: t("guide.faq7Question"),
        searchText: `${t("guide.faq7Question")} ${t("guide.faq7Answer")}`,
        content: <p>{t("guide.faq7Answer")}</p>,
      },
    ],
    [t]
  );

  const tocItems = useMemo<GuideTocItem[]>(
    () => [
      { id: "introduction", title: t("guide.introTitle"), subItems: [] },
      {
        id: "getting-started",
        title: t("guide.section1"),
        subItems: [
          { id: "provider-setup-bar", title: t("guide.providerSetupBarTitle") },
          { id: "ai-provider", title: t("guide.aiProviderSelectionTitle") },
          { id: "api-key", title: t("guide.apiKeyTitle") },
          { id: "openrouter-setup", title: t("guide.openrouterSetupTitle") },
          { id: "model-selection", title: t("guide.modelSelectionTitle") },
        ],
      },
      {
        id: "uploading-subtitles",
        title: t("guide.section2"),
        subItems: [
          { id: "upload-methods", title: t("guide.uploadMethodsTitle") },
          { id: "supported-formats", title: t("guide.supportedFormatsTitle") },
        ],
      },
      {
        id: "translation-settings",
        title: t("guide.section3"),
        subItems: [
          { id: "target-language", title: t("guide.targetLanguageTitle") },
          { id: "custom-prompt", title: t("guide.customPromptTitle") },
          { id: "token-estimator", title: t("guide.tokenEstimatorTitle") },
        ],
      },
      {
        id: "translating-process",
        title: t("guide.section4"),
        subItems: [
          { id: "start-translation", title: t("guide.startTranslationTitle") },
          {
            id: "translation-progress",
            title: t("guide.translationProgressTitle"),
          },
          {
            id: "translation-control",
            title: t("guide.translationControlTitle"),
          },
        ],
      },
      {
        id: "editing-subtitles",
        title: t("guide.section5"),
        subItems: [
          {
            id: "table-search-filter",
            title: t("guide.tableSearchFilterTitle"),
          },
          { id: "manual-edit", title: t("guide.manualEditTitle") },
          {
            id: "improve-translation",
            title: t("guide.improveTranslationTitle"),
          },
          { id: "retry-failed", title: t("guide.retryFailedTitle") },
          { id: "video-preview", title: t("guide.videoPreviewTitle") },
        ],
      },
      {
        id: "exporting-subtitles",
        title: t("guide.section6"),
        subItems: [
          { id: "export-options", title: t("guide.exportOptionsTitle") },
        ],
      },
      {
        id: "shortcuts-privacy",
        title: t("guide.shortcutsPrivacyTitle"),
        subItems: [
          {
            id: "keyboard-shortcuts",
            title: t("guide.keyboardShortcutsTitle"),
          },
          { id: "themes-privacy", title: t("guide.themesPrivacyTitle") },
        ],
      },
      {
        id: "troubleshooting",
        title: t("guide.section7"),
        subItems: [
          { id: "common-issues", title: t("guide.commonIssuesTitle") },
        ],
      },
      { id: "faq", title: t("guide.faqTitle"), subItems: [] },
      { id: "help-feedback", title: t("guide.helpTitle"), subItems: [] },
    ],
    [t]
  );

  const sectionSearchCorpus = useMemo<Record<SectionId, string>>(
    () => ({
      introduction: [
        t("guide.introTitle"),
        t("guide.introDescription"),
        t("guide.introText"),
        t("guide.multipleAiProvidersTitle"),
        t("guide.multipleAiProvidersDescription"),
      ].join(" "),
      "getting-started": [
        t("guide.section1"),
        t("guide.providerSetupBarTitle"),
        t("guide.providerSetupBarDescription"),
        t("guide.aiProviderSelectionTitle"),
        t("guide.aiProviderSelectionDescription"),
        t("guide.geminiProviderTitle"),
        t("guide.geminiProviderDescription"),
        ...geminiFeatures,
        t("guide.openrouterProviderTitle"),
        t("guide.openrouterProviderDescription"),
        ...openrouterFeatures,
        t("guide.providerRecommendation"),
        t("guide.apiKeyTitle"),
        t("guide.apiKeyDescription"),
        ...geminiKeySteps,
        t("guide.apiKeySaveNote"),
        t("guide.openrouterSetupTitle"),
        t("guide.openrouterSetupDescription"),
        ...openrouterSteps,
        t("guide.openrouterBenefitsTitle"),
        t("guide.openrouterBenefit1"),
        t("guide.openrouterBenefit2"),
        t("guide.openrouterBenefit3"),
        t("guide.openrouterBenefit4"),
        t("guide.modelSelectionTitle"),
        t("guide.modelSelectionDescription"),
        t("guide.geminiModelsTitle"),
        ...geminiModels.map((m) => `${m.name} ${m.meta} ${m.desc}`),
        t("guide.geminiLegacyMigrationNote"),
        t("guide.openrouterModelsTitle"),
        t("guide.freeModelsDesc"),
        t("guide.premiumModelsDesc"),
        t("guide.customModelsDesc"),
        t("guide.modelSelectionTip"),
      ].join(" "),
      "uploading-subtitles": [
        t("guide.section2"),
        t("guide.uploadMethodsTitle"),
        t("guide.uploadMethodsDescription"),
        t("guide.uploadMethod1Title"),
        t("guide.uploadMethod1Description"),
        t("guide.uploadMethod2Title"),
        t("guide.uploadMethod2Description"),
        t("guide.supportedFormatsTitle"),
        t("guide.supportedFormatsNote"),
        t("guide.formatSrtDesc"),
        t("guide.formatVttDesc"),
        t("guide.formatAssDesc"),
      ].join(" "),
      "translation-settings": [
        t("guide.section3"),
        t("guide.targetLanguageTitle"),
        t("guide.targetLanguageDescription"),
        t("guide.customPromptTitle"),
        t("guide.customPromptDescription"),
        t("guide.customPromptExample"),
        t("guide.customPromptTip"),
        t("guide.tokenEstimatorTitle"),
        t("guide.tokenEstimatorDescription"),
      ].join(" "),
      "translating-process": [
        t("guide.section4"),
        t("guide.startTranslationTitle"),
        t("guide.startTranslationDescription"),
        t("guide.batchEngineFeature1"),
        t("guide.batchEngineFeature2"),
        t("guide.batchEngineFeature3"),
        t("guide.batchEngineFeature4"),
        t("guide.translationProgressTitle"),
        t("guide.translationProgressDescription"),
        t("guide.statusPending"),
        t("guide.statusPendingDescription"),
        t("guide.statusTranslating"),
        t("guide.statusTranslatingDescription"),
        t("guide.statusTranslated"),
        t("guide.statusTranslatedDescription"),
        t("guide.statusError"),
        t("guide.statusErrorDescription"),
        t("guide.translationControlTitle"),
        t("guide.translationControlDescription"),
        t("guide.pauseResumeTitle"),
        t("guide.pauseResumeDescription"),
        t("guide.stopTitle"),
        t("guide.stopDescription"),
      ].join(" "),
      "editing-subtitles": [
        t("guide.section5"),
        t("guide.tableSearchFilterTitle"),
        t("guide.tableSearchFilterDescription"),
        t("guide.tableSearchFeature"),
        t("guide.tableFilterFeature"),
        t("guide.tableExpandFeature"),
        t("guide.manualEditTitle"),
        t("guide.manualEditDescription"),
        t("guide.editStep1"),
        t("guide.editStep2"),
        t("guide.editStep3"),
        t("guide.improveTranslationTitle"),
        t("guide.improveTranslationDescription"),
        t("guide.suggestionStyleNatural"),
        t("guide.suggestionStyleFormal"),
        t("guide.suggestionStyleCreative"),
        t("guide.aiSuggestionTip"),
        t("guide.retryFailedTitle"),
        t("guide.retryFailedDescription"),
        t("guide.retryButtonDescription"),
        t("guide.videoPreviewTitle"),
        t("guide.videoPreviewDescription"),
        t("guide.videoPreviewSource"),
        t("guide.videoPreviewModes"),
        t("guide.videoPreviewSync"),
      ].join(" "),
      "exporting-subtitles": [
        t("guide.section6"),
        t("guide.exportOptionsTitle"),
        t("guide.exportOptionsDescription"),
        t("guide.normalExportTitle"),
        t("guide.normalExportDescription"),
        t("guide.bilingualExportTitle"),
        t("guide.bilingualExportDescription"),
        t("guide.exportFormatTip"),
      ].join(" "),
      "shortcuts-privacy": [
        t("guide.shortcutsPrivacyTitle"),
        t("guide.keyboardShortcutsTitle"),
        t("guide.keyboardShortcutsDescription"),
        ...shortcutsList.map((s) => `${s.action} ${s.keys} ${s.scope}`),
        t("guide.themesPrivacyTitle"),
        t("guide.themesPrivacyDescription"),
        t("guide.themesDetail"),
        t("guide.languagesDetail"),
        t("guide.privacyDetail"),
      ].join(" "),
      troubleshooting: [
        t("guide.section7"),
        t("guide.commonIssuesTitle"),
        ...troubleshootingItems.map((item) => item.searchText),
      ].join(" "),
      faq: [
        t("guide.faqTitle"),
        t("guide.faqDescription"),
        ...faqItems.map((item) => item.searchText),
      ].join(" "),
      "help-feedback": [
        t("guide.helpTitle"),
        t("guide.helpText"),
        t("guide.quickTipsTitle"),
        t("guide.quickTip1"),
        t("guide.quickTip2"),
        t("guide.quickTip3"),
        t("guide.quickTip4"),
        t("guide.feedbackText"),
      ].join(" "),
    }),
    [
      t,
      geminiFeatures,
      openrouterFeatures,
      geminiKeySteps,
      openrouterSteps,
      geminiModels,
      shortcutsList,
      troubleshootingItems,
      faqItems,
    ]
  );

  const trimmedQuery = searchQuery.trim();
  const isSearchActive = trimmedQuery.length > 0;

  const matchedSectionIds = useMemo(() => {
    const matched = new Set<SectionId>();
    for (const id of ALL_SECTION_IDS) {
      if (!isSearchActive || matchesSearch(sectionSearchCorpus[id], trimmedQuery)) {
        matched.add(id);
      }
    }
    return matched;
  }, [isSearchActive, sectionSearchCorpus, trimmedQuery]);

  const matchedTroubleshooting = useMemo(() => {
    if (!isSearchActive) return troubleshootingItems;
    const directMatches = troubleshootingItems.filter((item) =>
      matchesSearch(item.searchText, trimmedQuery)
    );
    return directMatches.length > 0 ? directMatches : troubleshootingItems;
  }, [isSearchActive, troubleshootingItems, trimmedQuery]);

  const matchedFaqItems = useMemo(() => {
    if (!isSearchActive) return faqItems;
    const directMatches = faqItems.filter((item) =>
      matchesSearch(item.searchText, trimmedQuery)
    );
    return directMatches.length > 0 ? directMatches : faqItems;
  }, [isSearchActive, faqItems, trimmedQuery]);

  const matchedIssueIndices = useMemo(() => {
    if (!isSearchActive) return new Set<number>();
    return new Set(
      troubleshootingItems
        .filter((item) => matchesSearch(item.searchText, trimmedQuery))
        .map((item) => item.index)
    );
  }, [isSearchActive, troubleshootingItems, trimmedQuery]);

  const matchedFaqIndices = useMemo(() => {
    if (!isSearchActive) return new Set<number>();
    return new Set(
      faqItems
        .filter((item) => matchesSearch(item.searchText, trimmedQuery))
        .map((item) => item.index)
    );
  }, [isSearchActive, faqItems, trimmedQuery]);

  const filteredTocItems = useMemo(
    () => tocItems.filter((item) => matchedSectionIds.has(item.id as SectionId)),
    [tocItems, matchedSectionIds]
  );

  const trackableIds = useMemo(() => {
    const ids: string[] = [];
    for (const item of filteredTocItems) {
      ids.push(item.id);
      for (const sub of item.subItems) {
        ids.push(sub.id);
      }
    }
    return ids;
  }, [filteredTocItems]);

  // Keyboard shortcut `/` or `Ctrl/Cmd + K` to focus search
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditingField =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if (
        (event.ctrlKey || event.metaKey) &&
        !event.altKey &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
        return;
      }

      if (
        !isEditingField &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        event.key === "/"
      ) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Multi-level scroll-spy + back-to-top visibility
  useEffect(() => {
    const updateScrollSpy = () => {
      setShowBackToTop(window.scrollY > 300);

      if (trackableIds.length === 0) return;

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        const lastSection = filteredTocItems[filteredTocItems.length - 1];
        if (lastSection) {
          setActiveId(lastSection.id);
          return;
        }
      }

      let currentId = trackableIds[0];
      for (const id of trackableIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 140) {
          currentId = id;
        } else {
          break;
        }
      }
      setActiveId(currentId);
    };

    window.addEventListener("scroll", updateScrollSpy, { passive: true });
    updateScrollSpy();
    return () => window.removeEventListener("scroll", updateScrollSpy);
  }, [trackableIds, filteredTocItems]);

  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const scrollToSection = useCallback((sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      const yOffset = -88;
      const y = section.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({
        top: Math.max(0, y),
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
      setActiveId(sectionId);
    }
    setSidebarOpen(false);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const activeSectionTitle = useMemo(() => {
    for (const item of tocItems) {
      if (item.id === activeId) return item.title;
      const sub = item.subItems.find((s) => s.id === activeId);
      if (sub) return `${item.title} — ${sub.title}`;
    }
    return t("guide.introTitle");
  }, [activeId, tocItems, t]);

  const allIssuesOpen =
    matchedTroubleshooting.length > 0 &&
    matchedTroubleshooting.every(
      (item) => Boolean(openIssues[item.index]) || matchedIssueIndices.has(item.index)
    );

  const allFaqsOpen =
    matchedFaqItems.length > 0 &&
    matchedFaqItems.every(
      (item) => Boolean(openFaqs[item.index]) || matchedFaqIndices.has(item.index)
    );

  const toggleAllIssues = () => {
    const nextState = !allIssuesOpen;
    setOpenIssues((prev) => {
      const updated = { ...prev };
      for (const item of matchedTroubleshooting) {
        updated[item.index] = nextState;
      }
      return updated;
    });
  };

  const toggleAllFaqs = () => {
    const nextState = !allFaqsOpen;
    setOpenFaqs((prev) => {
      const updated = { ...prev };
      for (const item of matchedFaqItems) {
        updated[item.index] = nextState;
      }
      return updated;
    });
  };

  const quickStartSteps = [
    {
      step: "01",
      target: "getting-started",
      title: t("guide.quickStartStep1Title"),
      desc: t("guide.quickStartStep1Desc"),
    },
    {
      step: "02",
      target: "uploading-subtitles",
      title: t("guide.quickStartStep2Title"),
      desc: t("guide.quickStartStep2Desc"),
    },
    {
      step: "03",
      target: "translation-settings",
      title: t("guide.quickStartStep3Title"),
      desc: t("guide.quickStartStep3Desc"),
    },
    {
      step: "04",
      target: "editing-subtitles",
      title: t("guide.quickStartStep4Title"),
      desc: t("guide.quickStartStep4Desc"),
    },
  ];

  const suggestedTopicChips = [
    t("guideUi.topicChipApiKey"),
    t("guideUi.topicChipOpenRouter"),
    t("guideUi.topicChipCustomPrompt"),
    t("guideUi.topicChipBilingualExport"),
    t("guideUi.topicChipRateLimit"),
  ];

  const matchedCount = matchedSectionIds.size;

  return (
    <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-10 pb-16 print:p-0">
      {/* Skip Link */}
      <a
        href="#guide-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring"
      >
        {t("guideUi.skipToContent")}
      </a>

      {/* Page Header + Single Unified Search */}
      <div className="border-b border-border pb-6 mb-6 md:mb-8 print:hidden">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div className="min-w-0">
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              {t("guide.title")}
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground mt-1.5 max-w-2xl">
              {t("guide.subtitle")}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 lg:min-w-[400px]">
            <div role="search" className="relative flex-1 min-w-0">
              <label htmlFor="guide-search" className="sr-only">
                {t("guideUi.searchLabel")}
              </label>
              <Search
                className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <Input
                ref={searchInputRef}
                id="guide-search"
                type="search"
                placeholder={t("guideUi.searchPlaceholder")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    if (searchQuery) {
                      setSearchQuery("");
                    } else {
                      searchInputRef.current?.blur();
                    }
                  }
                }}
                className="pl-9 pr-14 h-11 md:h-9 text-base md:text-sm rounded-lg bg-background border-border [&::-webkit-search-cancel-button]:hidden"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    searchInputRef.current?.focus();
                  }}
                  aria-label={t("guideUi.clearSearch")}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[32px] min-w-[32px] inline-flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : (
                <KbdBadge className="hidden sm:inline-flex pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2">
                  /
                </KbdBadge>
              )}
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => window.print()}
              className="min-h-[44px] md:min-h-9 md:h-9 gap-2 px-3 cursor-pointer shrink-0"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>{t("guideUi.printGuide")}</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Sticky Mobile Section Bar */}
      <div className="md:hidden sticky top-14 z-30 -mx-4 px-4 py-2 bg-background/95 backdrop-blur-sm border-b border-border mb-5 flex items-center justify-between gap-3 print:hidden">
        <span className="truncate text-sm font-medium text-foreground min-w-0">
          {activeSectionTitle}
        </span>
        <Button
          ref={mobileDrawerTriggerRef}
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setSidebarOpen(true)}
          aria-expanded={sidebarOpen}
          aria-haspopup="dialog"
          aria-label={t("guideUi.openTableOfContents")}
          className="min-h-[44px] gap-2 px-3 shrink-0 cursor-pointer"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
          <span>{t("guideUi.contents")}</span>
        </Button>
      </div>

      {/* Print-only title */}
      <div className="hidden print:block print:mb-6">
        <h1 className="font-display text-3xl font-bold text-foreground">
          {t("common.appTitle")} — {t("guide.title")}
        </h1>
        <p className="text-muted-foreground mt-1.5">{t("guide.subtitle")}</p>
        <div className="border-b border-border my-4" />
      </div>

      {/* 2-Column Documentation Shell */}
      <div className="flex flex-col md:flex-row gap-8 lg:gap-10 print:block">
        {/* Sticky Left TOC Rail (Desktop, NO search box) */}
        <aside className="hidden md:block md:w-64 lg:w-68 shrink-0 print:hidden">
          <div className="sticky top-20 rounded-xl border border-border bg-card/60 p-3">
            <GuideTocList
              items={filteredTocItems}
              activeId={activeId}
              onSelectSection={scrollToSection}
              tocTitle={t("guide.tocTitle")}
            />
          </div>
        </aside>

        {/* Accessible Mobile TOC Drawer */}
        <MobileTocDrawer
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          triggerRef={mobileDrawerTriggerRef}
          items={filteredTocItems}
          activeId={activeId}
          onSelectSection={scrollToSection}
          tocTitle={t("guide.tocTitle")}
          closeLabel={t("guideUi.closeTableOfContents")}
        />

        {/* Main Reading Column */}
        <div
          id="guide-content"
          tabIndex={-1}
          className="flex-1 min-w-0 max-w-3xl focus:outline-none print:max-w-none print:w-full [overflow-wrap:anywhere]"
        >
          {/* Live Search Status Banner */}
          {isSearchActive && (
            <div
              aria-live="polite"
              className="mb-6 rounded-xl border border-primary/25 bg-primary/5 px-4 py-3 flex flex-wrap items-center justify-between gap-2 print:hidden"
            >
              <span className="text-sm font-medium text-foreground">
                {matchedCount === 1
                  ? t("guideUi.searchResultsCountOne", { query: trimmedQuery })
                  : t("guideUi.searchResultsCount", {
                      count: matchedCount,
                      query: trimmedQuery,
                    })}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  searchInputRef.current?.focus();
                }}
                className="min-h-[36px] text-xs cursor-pointer"
              >
                {t("guideUi.clearSearch")}
              </Button>
            </div>
          )}

          {/* Empty Search State */}
          {isSearchActive && matchedCount === 0 ? (
            <div className="rounded-xl border border-border bg-card p-6 sm:p-8 text-center space-y-5">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-muted border border-border text-muted-foreground mx-auto">
                <Search className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-1.5 max-w-md mx-auto">
                <h2 className="font-display text-lg font-semibold text-foreground">
                  {t("guideUi.emptySearchTitle")}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {t("guideUi.emptySearchDescription")}
                </p>
              </div>
              <div className="space-y-2.5">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {t("guideUi.emptySearchTopicsLabel")}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {suggestedTopicChips.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => setSearchQuery(chip)}
                      className="inline-flex items-center min-h-[36px] px-3 py-1.5 rounded-full border border-border bg-muted/50 hover:bg-primary/10 hover:border-primary/30 hover:text-primary text-xs sm:text-sm font-medium text-foreground cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    searchInputRef.current?.focus();
                  }}
                  className="min-h-[44px] cursor-pointer"
                >
                  {t("guideUi.resetSearch")}
                </Button>
              </div>
            </div>
          ) : (
            <>
              {/* Quick-Start 4-Step Horizontal Jump Strip */}
              {!isSearchActive && (
                <nav
                  aria-label={t("guide.quickStartLabel")}
                  className="mb-8 print:hidden"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5">
                    {t("guide.quickStartLabel")}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {quickStartSteps.map((item) => (
                      <a
                        key={item.target}
                        href={`#${item.target}`}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(item.target);
                        }}
                        className="group min-h-[44px] rounded-xl border border-border bg-card p-3.5 hover:border-primary/40 hover:bg-muted/40 transition-colors duration-150 flex flex-col items-stretch justify-start text-left gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono tabular-nums text-[11px] font-semibold px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                            {item.step}
                          </span>
                          <ArrowRight
                            className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors duration-150"
                            aria-hidden="true"
                          />
                        </div>
                        <div>
                          <span className="font-display text-sm font-semibold text-foreground block leading-snug">
                            {item.title}
                          </span>
                          <span className="text-xs text-muted-foreground block mt-0.5 leading-snug">
                            {item.desc}
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                </nav>
              )}

              {/* Section: Introduction */}
              {matchedSectionIds.has("introduction") && (
                <section
                  id="introduction"
                  className="scroll-mt-24 py-8 first:pt-0 border-b border-border space-y-5"
                >
                  <GuideSectionHeader
                    icon={BookOpen}
                    title={t("guide.introTitle")}
                    description={t("guide.introDescription")}
                    iconAccent="primary"
                  />
                  <p className="text-[15px] sm:text-base leading-7 text-foreground/90">
                    {t("guide.introText")}
                  </p>
                  <GuideCallout
                    variant="success"
                    title={t("guide.multipleAiProvidersTitle")}
                  >
                    {t("guide.multipleAiProvidersDescription")}
                  </GuideCallout>
                </section>
              )}

              {/* Section 1: Getting Started */}
              {matchedSectionIds.has("getting-started") && (
                <section
                  id="getting-started"
                  className="scroll-mt-24 py-8 first:pt-0 border-b border-border space-y-8"
                >
                  <GuideSectionHeader
                    icon={Key}
                    title={t("guide.section1")}
                  />

                  {/* Provider Setup Bar */}
                  <div
                    id="provider-setup-bar"
                    className="scroll-mt-24 space-y-2.5"
                  >
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {t("guide.providerSetupBarTitle")}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-7 text-muted-foreground">
                      {t("guide.providerSetupBarDescription")}
                    </p>
                  </div>

                  {/* AI Provider Selection */}
                  <div id="ai-provider" className="scroll-mt-24 space-y-4">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {t("guide.aiProviderSelectionTitle")}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-7 text-muted-foreground">
                      {t("guide.aiProviderSelectionDescription")}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="guide-print-avoid-break min-w-0 rounded-xl border border-border bg-card p-5 space-y-3">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2 h-2 rounded-full bg-primary shrink-0"
                            aria-hidden="true"
                          />
                          <h4 className="font-display font-semibold text-base text-foreground">
                            {t("guide.geminiProviderTitle")}
                          </h4>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {t("guide.geminiProviderDescription")}
                        </p>
                        <ul className="text-xs sm:text-sm text-foreground/85 space-y-2">
                          {geminiFeatures.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2"
                            >
                              <CheckCircle2
                                className="h-4 w-4 text-primary shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="guide-print-avoid-break min-w-0 rounded-xl border border-border bg-card p-5 space-y-3">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"
                            aria-hidden="true"
                          />
                          <h4 className="font-display font-semibold text-base text-foreground">
                            {t("guide.openrouterProviderTitle")}
                          </h4>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {t("guide.openrouterProviderDescription")}
                        </p>
                        <ul className="text-xs sm:text-sm text-foreground/85 space-y-2">
                          {openrouterFeatures.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2"
                            >
                              <CheckCircle2
                                className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <GuideCallout variant="tip">
                      {t("guide.providerRecommendation")}
                    </GuideCallout>
                  </div>

                  {/* Gemini API Key */}
                  <div id="api-key" className="scroll-mt-24 space-y-3.5">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {t("guide.apiKeyTitle")}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-7 text-muted-foreground">
                      {t("guide.apiKeyDescription")}
                    </p>
                    <GuideStepList steps={geminiKeySteps} accent="primary" />
                    <GuideCallout variant="warning">
                      {t("guide.apiKeySaveNote")}
                    </GuideCallout>
                  </div>

                  {/* OpenRouter Setup */}
                  <div
                    id="openrouter-setup"
                    className="scroll-mt-24 space-y-3.5"
                  >
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {t("guide.openrouterSetupTitle")}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-7 text-muted-foreground">
                      {t("guide.openrouterSetupDescription")}
                    </p>
                    <GuideStepList steps={openrouterSteps} accent="emerald" />
                    <GuideCallout
                      variant="success"
                      title={t("guide.openrouterBenefitsTitle")}
                    >
                      <ul className="list-disc pl-5 space-y-1 mt-1">
                        <li>{t("guide.openrouterBenefit1")}</li>
                        <li>{t("guide.openrouterBenefit2")}</li>
                        <li>{t("guide.openrouterBenefit3")}</li>
                        <li>{t("guide.openrouterBenefit4")}</li>
                      </ul>
                    </GuideCallout>
                  </div>

                  {/* Model Selection */}
                  <div
                    id="model-selection"
                    className="scroll-mt-24 space-y-4"
                  >
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {t("guide.modelSelectionTitle")}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-7 text-muted-foreground">
                      {t("guide.modelSelectionDescription")}
                    </p>

                    <div className="space-y-3">
                      <h4 className="font-display text-sm font-semibold text-foreground">
                        {t("guide.geminiModelsTitle")}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {geminiModels.map((model) => (
                          <div
                            key={model.name}
                            className={cn(
                              "guide-print-avoid-break min-w-0 rounded-xl border bg-card p-4 space-y-2",
                              model.highlight
                                ? "border-primary/40"
                                : "border-border"
                            )}
                          >
                            <div className="space-y-1">
                              <strong className="font-display text-sm font-semibold text-foreground block">
                                {model.name}
                              </strong>
                              <span
                                className={cn(
                                  "font-mono tabular-nums text-[11px] font-medium inline-block px-2 py-0.5 rounded-md border",
                                  model.highlight
                                    ? "border-primary/25 bg-primary/8 text-primary"
                                    : "border-border bg-muted text-muted-foreground"
                                )}
                              >
                                {model.meta}
                              </span>
                            </div>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              {model.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <GuideCallout variant="tip">
                      {t("guide.geminiLegacyMigrationNote")}
                    </GuideCallout>

                    <div className="guide-print-avoid-break rounded-xl border border-border bg-card p-5 space-y-2.5">
                      <h4 className="font-display font-semibold text-sm text-foreground">
                        {t("guide.openrouterModelsTitle")}
                      </h4>
                      <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted-foreground leading-relaxed">
                        <li>{t("guide.freeModelsDesc")}</li>
                        <li>{t("guide.premiumModelsDesc")}</li>
                        <li>{t("guide.customModelsDesc")}</li>
                      </ul>
                    </div>

                    <GuideCallout variant="success">
                      {t("guide.modelSelectionTip")}
                    </GuideCallout>
                  </div>
                </section>
              )}

              {/* Section 2: Uploading Subtitles */}
              {matchedSectionIds.has("uploading-subtitles") && (
                <section
                  id="uploading-subtitles"
                  className="scroll-mt-24 py-8 first:pt-0 border-b border-border space-y-7"
                >
                  <GuideSectionHeader
                    icon={FileType}
                    title={t("guide.section2")}
                  />

                  <div id="upload-methods" className="scroll-mt-24 space-y-3.5">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {t("guide.uploadMethodsTitle")}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-7 text-muted-foreground">
                      {t("guide.uploadMethodsDescription")}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="guide-print-avoid-break min-w-0 rounded-xl border border-border bg-card p-5 flex items-start gap-3">
                        <MousePointerClick
                          className="h-4 w-4 text-primary shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <div className="min-w-0 space-y-1">
                          <h4 className="font-display text-sm font-semibold text-foreground">
                            {t("guide.uploadMethod1Title")}
                          </h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {t("guide.uploadMethod1Description")}
                          </p>
                        </div>
                      </div>
                      <div className="guide-print-avoid-break min-w-0 rounded-xl border border-border bg-card p-5 flex items-start gap-3">
                        <UploadCloud
                          className="h-4 w-4 text-primary shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <div className="min-w-0 space-y-1">
                          <h4 className="font-display text-sm font-semibold text-foreground">
                            {t("guide.uploadMethod2Title")}
                          </h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {t("guide.uploadMethod2Description")}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    id="supported-formats"
                    className="scroll-mt-24 space-y-3.5"
                  >
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {t("guide.supportedFormatsTitle")}
                    </h3>
                    <GuideCallout variant="warning">
                      {t("guide.supportedFormatsNote")}
                    </GuideCallout>
                    <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                      <li>{t("guide.formatSrtDesc")}</li>
                      <li>{t("guide.formatVttDesc")}</li>
                      <li>{t("guide.formatAssDesc")}</li>
                    </ul>
                  </div>
                </section>
              )}

              {/* Section 3: Translation Settings */}
              {matchedSectionIds.has("translation-settings") && (
                <section
                  id="translation-settings"
                  className="scroll-mt-24 py-8 first:pt-0 border-b border-border space-y-7"
                >
                  <GuideSectionHeader
                    icon={Languages}
                    title={t("guide.section3")}
                  />

                  <div id="target-language" className="scroll-mt-24 space-y-2.5">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {t("guide.targetLanguageTitle")}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-7 text-muted-foreground">
                      {t("guide.targetLanguageDescription")}
                    </p>
                  </div>

                  <div id="custom-prompt" className="scroll-mt-24 space-y-3.5">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {t("guide.customPromptTitle")}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-7 text-muted-foreground">
                      {t("guide.customPromptDescription")}
                    </p>
                    <CopyablePromptBlock
                      label={t("guideUi.promptExampleLabel")}
                      code={t("guide.customPromptExample")}
                      copyLabel={t("guideUi.copy")}
                      copiedLabel={t("guideUi.copied")}
                    />
                    <GuideCallout variant="tip">
                      {t("guide.customPromptTip")}
                    </GuideCallout>
                  </div>

                  <div id="token-estimator" className="scroll-mt-24 space-y-2.5">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {t("guide.tokenEstimatorTitle")}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-7 text-muted-foreground">
                      {t("guide.tokenEstimatorDescription")}
                    </p>
                  </div>
                </section>
              )}

              {/* Section 4: Translation Process */}
              {matchedSectionIds.has("translating-process") && (
                <section
                  id="translating-process"
                  className="scroll-mt-24 py-8 first:pt-0 border-b border-border space-y-7"
                >
                  <GuideSectionHeader
                    icon={Play}
                    title={t("guide.section4")}
                  />

                  <div
                    id="start-translation"
                    className="scroll-mt-24 space-y-3"
                  >
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {t("guide.startTranslationTitle")}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-7 text-muted-foreground">
                      {t("guide.startTranslationDescription")}
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                      <li>{t("guide.batchEngineFeature1")}</li>
                      <li>{t("guide.batchEngineFeature2")}</li>
                      <li>{t("guide.batchEngineFeature3")}</li>
                      <li>{t("guide.batchEngineFeature4")}</li>
                    </ul>
                  </div>

                  <div
                    id="translation-progress"
                    className="scroll-mt-24 space-y-3.5"
                  >
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {t("guide.translationProgressTitle")}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-7 text-muted-foreground">
                      {t("guide.translationProgressDescription")}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        {
                          label: t("guide.statusPending"),
                          desc: t("guide.statusPendingDescription"),
                          dot: "bg-zinc-400",
                        },
                        {
                          label: t("guide.statusTranslating"),
                          desc: t("guide.statusTranslatingDescription"),
                          dot: "bg-amber-500",
                        },
                        {
                          label: t("guide.statusTranslated"),
                          desc: t("guide.statusTranslatedDescription"),
                          dot: "bg-emerald-500",
                        },
                        {
                          label: t("guide.statusError"),
                          desc: t("guide.statusErrorDescription"),
                          dot: "bg-rose-500",
                        },
                      ].map((status) => (
                        <div
                          key={status.label}
                          className="guide-print-avoid-break rounded-xl border border-border bg-card p-4 flex items-start gap-2.5"
                        >
                          <span
                            className={cn(
                              "w-2.5 h-2.5 rounded-full shrink-0 mt-1.5",
                              status.dot
                            )}
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <strong className="text-sm text-foreground block">
                              {status.label}
                            </strong>
                            <span className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                              {status.desc}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    id="translation-control"
                    className="scroll-mt-24 space-y-3.5"
                  >
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {t("guide.translationControlTitle")}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-7 text-muted-foreground">
                      {t("guide.translationControlDescription")}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="guide-print-avoid-break rounded-xl border border-border bg-card p-4 flex items-start gap-3">
                        <PauseCircle
                          className="h-4 w-4 text-amber-500 shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <h4 className="font-display text-sm font-semibold text-foreground">
                            {t("guide.pauseResumeTitle")}
                          </h4>
                          <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
                            {t("guide.pauseResumeDescription")}
                          </p>
                        </div>
                      </div>
                      <div className="guide-print-avoid-break rounded-xl border border-border bg-card p-4 flex items-start gap-3">
                        <StopCircle
                          className="h-4 w-4 text-rose-500 shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <h4 className="font-display text-sm font-semibold text-foreground">
                            {t("guide.stopTitle")}
                          </h4>
                          <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
                            {t("guide.stopDescription")}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* Section 5: Editing & Video Preview */}
              {matchedSectionIds.has("editing-subtitles") && (
                <section
                  id="editing-subtitles"
                  className="scroll-mt-24 py-8 first:pt-0 border-b border-border space-y-7"
                >
                  <GuideSectionHeader
                    icon={Edit}
                    title={t("guide.section5")}
                  />

                  <div
                    id="table-search-filter"
                    className="scroll-mt-24 space-y-3"
                  >
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {t("guide.tableSearchFilterTitle")}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-7 text-muted-foreground">
                      {t("guide.tableSearchFilterDescription")}
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                      <li>{t("guide.tableSearchFeature")}</li>
                      <li>{t("guide.tableFilterFeature")}</li>
                      <li>{t("guide.tableExpandFeature")}</li>
                    </ul>
                  </div>

                  <div id="manual-edit" className="scroll-mt-24 space-y-3">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {t("guide.manualEditTitle")}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-7 text-muted-foreground">
                      {t("guide.manualEditDescription")}
                    </p>
                    <GuideStepList
                      steps={[
                        t("guide.editStep1"),
                        t("guide.editStep2"),
                        t("guide.editStep3"),
                      ]}
                    />
                  </div>

                  <div
                    id="improve-translation"
                    className="scroll-mt-24 space-y-3.5"
                  >
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {t("guide.improveTranslationTitle")}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-7 text-muted-foreground">
                      {t("guide.improveTranslationDescription")}
                    </p>
                    <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                      <li>{t("guide.suggestionStyleNatural")}</li>
                      <li>{t("guide.suggestionStyleFormal")}</li>
                      <li>{t("guide.suggestionStyleCreative")}</li>
                    </ul>
                    <aside
                      role="note"
                      className="guide-print-avoid-break rounded-xl border border-primary/25 bg-primary/5 p-4 flex items-start gap-3"
                    >
                      <MessageSquareMore
                        className="h-4 w-4 text-primary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <p className="text-sm text-foreground/90 leading-relaxed">
                        {t("guide.aiSuggestionTip")}
                      </p>
                    </aside>
                  </div>

                  <div id="retry-failed" className="scroll-mt-24 space-y-3">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {t("guide.retryFailedTitle")}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-7 text-muted-foreground">
                      {t("guide.retryFailedDescription")}
                    </p>
                    <aside
                      role="note"
                      className="guide-print-avoid-break rounded-xl border border-border bg-card p-4 flex items-start gap-3"
                    >
                      <RotateCw
                        className="h-4 w-4 text-primary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <p className="text-sm text-foreground/90 leading-relaxed">
                        {t("guide.retryButtonDescription")}
                      </p>
                    </aside>
                  </div>

                  <div id="video-preview" className="scroll-mt-24 space-y-3">
                    <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
                      <MonitorPlay
                        className="h-4 w-4 text-primary shrink-0"
                        aria-hidden="true"
                      />
                      <span>{t("guide.videoPreviewTitle")}</span>
                    </h3>
                    <p className="text-[15px] sm:text-base leading-7 text-muted-foreground">
                      {t("guide.videoPreviewDescription")}
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                      <li>{t("guide.videoPreviewSource")}</li>
                      <li>{t("guide.videoPreviewModes")}</li>
                      <li>{t("guide.videoPreviewSync")}</li>
                    </ul>
                  </div>
                </section>
              )}

              {/* Section 6: Exporting Subtitles */}
              {matchedSectionIds.has("exporting-subtitles") && (
                <section
                  id="exporting-subtitles"
                  className="scroll-mt-24 py-8 first:pt-0 border-b border-border space-y-6"
                >
                  <GuideSectionHeader
                    icon={Download}
                    title={t("guide.section6")}
                  />

                  <div id="export-options" className="scroll-mt-24 space-y-4">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {t("guide.exportOptionsTitle")}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-7 text-muted-foreground">
                      {t("guide.exportOptionsDescription")}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="guide-print-avoid-break rounded-xl border border-border bg-card p-5 space-y-1.5">
                        <h4 className="font-display text-sm font-semibold text-foreground">
                          {t("guide.normalExportTitle")}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {t("guide.normalExportDescription")}
                        </p>
                      </div>
                      <div className="guide-print-avoid-break rounded-xl border border-border bg-card p-5 space-y-1.5">
                        <h4 className="font-display text-sm font-semibold text-foreground">
                          {t("guide.bilingualExportTitle")}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {t("guide.bilingualExportDescription")}
                        </p>
                      </div>
                    </div>
                  </div>

                  <GuideCallout variant="tip">
                    {t("guide.exportFormatTip")}
                  </GuideCallout>
                </section>
              )}

              {/* Section: Shortcuts, Themes & Privacy */}
              {matchedSectionIds.has("shortcuts-privacy") && (
                <section
                  id="shortcuts-privacy"
                  className="scroll-mt-24 py-8 first:pt-0 border-b border-border space-y-7"
                >
                  <GuideSectionHeader
                    icon={Keyboard}
                    title={t("guide.shortcutsPrivacyTitle")}
                  />

                  <div
                    id="keyboard-shortcuts"
                    className="scroll-mt-24 space-y-3.5"
                  >
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {t("guide.keyboardShortcutsTitle")}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-7 text-muted-foreground">
                      {t("guide.keyboardShortcutsDescription")}
                    </p>
                    <div className="guide-print-avoid-break rounded-xl border border-border bg-card overflow-x-auto">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="border-b border-border bg-muted/40">
                            <th className="py-2.5 px-4 font-medium text-foreground">
                              {t("guide.shortcutColAction")}
                            </th>
                            <th className="py-2.5 px-4 font-medium text-foreground">
                              {t("guide.shortcutColKeys")}
                            </th>
                            <th className="py-2.5 px-4 font-medium text-foreground">
                              {t("guide.shortcutColScope")}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border/70">
                          {shortcutsList.map((row) => (
                            <tr key={row.action}>
                              <td className="py-2.5 px-4 text-foreground/90">
                                {row.action}
                              </td>
                              <td className="py-2.5 px-4">
                                <KbdBadge className="whitespace-nowrap">
                                  {row.keys}
                                </KbdBadge>
                              </td>
                              <td className="py-2.5 px-4 text-muted-foreground whitespace-nowrap">
                                {row.scope}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div id="themes-privacy" className="scroll-mt-24 space-y-3">
                    <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
                      <ShieldCheck
                        className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{t("guide.themesPrivacyTitle")}</span>
                    </h3>
                    <p className="text-[15px] sm:text-base leading-7 text-muted-foreground">
                      {t("guide.themesPrivacyDescription")}
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                      <li>{t("guide.themesDetail")}</li>
                      <li>{t("guide.languagesDetail")}</li>
                      <li>{t("guide.privacyDetail")}</li>
                    </ul>
                  </div>
                </section>
              )}

              {/* Section 7: Troubleshooting */}
              {matchedSectionIds.has("troubleshooting") && (
                <section
                  id="troubleshooting"
                  className="scroll-mt-24 py-8 first:pt-0 border-b border-border space-y-5"
                >
                  <GuideSectionHeader
                    icon={AlertTriangle}
                    title={t("guide.section7")}
                    iconAccent="warning"
                  />

                  <div id="common-issues" className="scroll-mt-24 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {t("guide.commonIssuesTitle")}
                      </h3>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={toggleAllIssues}
                        className="print:hidden min-h-[36px] text-xs cursor-pointer"
                      >
                        {allIssuesOpen
                          ? t("guideUi.collapseAll")
                          : t("guideUi.expandAll")}
                      </Button>
                    </div>

                    <div className="space-y-2.5">
                      {matchedTroubleshooting.map((issue) => {
                        const isMatched = matchedIssueIndices.has(issue.index);
                        const isOpen = Boolean(openIssues[issue.index]) || isMatched;
                        return (
                          <GuideAccordion
                            key={issue.id}
                            id={issue.id}
                            title={issue.title}
                            isOpen={isOpen}
                            highlighted={isMatched}
                            onToggle={() =>
                              setOpenIssues((prev) => ({
                                ...prev,
                                [issue.index]: !isOpen,
                              }))
                            }
                          >
                            {issue.content}
                          </GuideAccordion>
                        );
                      })}
                    </div>
                  </div>
                </section>
              )}

              {/* Section: FAQ */}
              {matchedSectionIds.has("faq") && (
                <section
                  id="faq"
                  className="scroll-mt-24 py-8 first:pt-0 border-b border-border space-y-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <GuideSectionHeader
                      icon={HelpCircle}
                      title={t("guide.faqTitle")}
                      description={t("guide.faqDescription")}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={toggleAllFaqs}
                      className="print:hidden min-h-[36px] text-xs cursor-pointer shrink-0"
                    >
                      {allFaqsOpen
                        ? t("guideUi.collapseAll")
                        : t("guideUi.expandAll")}
                    </Button>
                  </div>

                  <div className="space-y-2.5">
                    {matchedFaqItems.map((faq) => {
                      const isMatched = matchedFaqIndices.has(faq.index);
                      const isOpen = Boolean(openFaqs[faq.index]) || isMatched;
                      return (
                        <GuideAccordion
                          key={faq.index}
                          id={faq.id}
                          title={faq.question}
                          isOpen={isOpen}
                          highlighted={isMatched}
                          onToggle={() =>
                            setOpenFaqs((prev) => ({
                              ...prev,
                              [faq.index]: !isOpen,
                            }))
                          }
                        >
                          {faq.content}
                        </GuideAccordion>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Section: Help, Quick Tips & Bottom Escalation CTA */}
              {matchedSectionIds.has("help-feedback") && (
                <section
                  id="help-feedback"
                  className="scroll-mt-24 py-8 first:pt-0 space-y-5"
                >
                  <GuideSectionHeader
                    icon={LifeBuoy}
                    title={t("guide.helpTitle")}
                  />

                  <div className="guide-print-avoid-break rounded-xl border border-border bg-card p-6 space-y-5">
                    <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
                      {t("guide.helpText")}
                    </p>

                    <div className="rounded-lg bg-muted/40 border border-border p-4 space-y-2">
                      <h3 className="font-display font-semibold text-sm text-foreground flex items-center gap-2">
                        <Sparkles
                          className="h-4 w-4 text-primary shrink-0"
                          aria-hidden="true"
                        />
                        <span>{t("guide.quickTipsTitle")}</span>
                      </h3>
                      <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1.5 leading-relaxed">
                        <li>{t("guide.quickTip1")}</li>
                        <li>{t("guide.quickTip2")}</li>
                        <li>{t("guide.quickTip3")}</li>
                        <li>{t("guide.quickTip4")}</li>
                      </ul>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {t("guide.feedbackText")}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-1 print:hidden">
                      <Button asChild className="min-h-[44px] sm:min-h-9">
                        <Link href={locale === "vi" ? "/vi" : "/"}>
                          {t("guideUi.openTranslator")}
                        </Link>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        className="min-h-[44px] sm:min-h-9"
                      >
                        <Link href={locale === "vi" ? "/vi/contact" : "/contact"}>
                          {t("guideUi.contactSupport")}
                        </Link>
                      </Button>
                    </div>
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </div>

      {/* Back to top button */}
      <button
        type="button"
        onClick={handleBackToTop}
        className={cn(
          "fixed bottom-6 right-6 min-h-[44px] min-w-[44px] h-11 w-11 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full shadow-md flex items-center justify-center cursor-pointer transition-[opacity,transform,background-color] duration-150 motion-reduce:transition-none motion-reduce:transform-none print:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          showBackToTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-2 pointer-events-none"
        )}
        aria-label={t("guideUi.backToTop")}
      >
        <ArrowUp className="w-4 h-4" aria-hidden="true" />
      </button>

      {/* Print-only footer */}
      <div className="hidden print:block mt-8 text-center text-sm text-muted-foreground border-t border-border pt-4">
        <p>
          {t("common.appTitle")} © {new Date().getFullYear()}
        </p>
        <p className="mt-1">{t("guideUi.printedGuide")}</p>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "@/app/globals.css";
import { I18nProvider } from "@/lib/i18n/I18nContext";
import type { Locale } from "@/lib/i18n";
import { ThemeProvider } from "@/components/ThemeProvider";
import { KeyboardShortcuts } from "@/components/KeyboardShortcuts";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { AnalyticsConsentBanner } from "@/components/AnalyticsConsentBanner";
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
});

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.classList.remove('light','dark');r.classList.add(d?'dark':'light');}catch(e){}})();`;

const PROVIDER_KEY_INIT_SCRIPT = `(function(){try{var p=new URLSearchParams(window.location.search).get('provider');p=p?p.trim().toLowerCase():'';if(p!=='gemini'&&p!=='openrouter'){p=localStorage.getItem('ai_provider')==='openrouter'?'openrouter':'gemini';}var k=localStorage.getItem(p==='openrouter'?'openrouter_api_key':'gemini_api_key');if(k&&k.trim()){document.documentElement.dataset.hasApiKey='1';}}catch(e){}})();`;

const ROOT_METADATA_COPY: Record<
  Locale,
  {
    defaultTitle: string;
    description: string;
    twitterDescription: string;
    ogAlt: string;
    ogLocale: string;
    canonical: string;
    keywords: string[];
  }
> = {
  en: {
    defaultTitle: "SubtitleAI - Free AI Subtitle Translator",
    description:
      "Translate SRT, VTT, and ASS subtitles into 47+ languages with 100% client-side BYOK AI (Google Gemini & OpenRouter), bilingual export, and live video preview.",
    twitterDescription:
      "100% client-side BYOK subtitle translator for SRT, VTT & ASS into 47+ languages via Google Gemini & OpenRouter, with bilingual export and live video preview.",
    ogAlt: "SubtitleAI - AI Subtitle Translator",
    ogLocale: "en_US",
    canonical: "/",
    keywords: [
      "ai subtitle translator",
      "free ai subtitle translator",
      "ai subtitle translator free",
      "online subtitle translator",
      "srt translator",
      "ai srt translator",
      "gemini subtitle translator",
      "gemini srt translator",
      "translate srt file",
      "vtt translator",
      "ass translator",
      "bilingual subtitles",
      "subtitle translator",
    ],
  },
  vi: {
    defaultTitle: "SubtitleAI - Dịch Phụ Đề SRT, VTT, ASS Bằng AI Miễn Phí",
    description:
      "Dịch phụ đề SRT, VTT và ASS sang hơn 47 ngôn ngữ miễn phí 100% trên trình duyệt với Google Gemini hoặc OpenRouter (BYOK), hỗ trợ xuất song ngữ và xem trước video trực tiếp.",
    twitterDescription:
      "Công cụ dịch phụ đề SRT, VTT, ASS sang 47+ ngôn ngữ chạy 100% trên trình duyệt với Gemini & OpenRouter, xuất song ngữ và xem trước video trực tiếp.",
    ogAlt: "SubtitleAI - Công cụ dịch phụ đề AI miễn phí",
    ogLocale: "vi_VN",
    canonical: "/vi",
    keywords: [
      "dịch phụ đề ai",
      "dịch file srt sang tiếng việt",
      "dịch phụ đề srt",
      "dịch phụ đề online",
      "dịch phụ đề phim miễn phí",
      "dịch phụ đề vtt",
      "dịch phụ đề ass",
      "tạo phụ đề song ngữ",
      "dịch phụ đề gemini",
      "dịch phụ đề openrouter",
      "subtitle translator",
    ],
  },
};

export function buildRootMetadata(locale: Locale): Metadata {
  const copy = ROOT_METADATA_COPY[locale];
  return {
    metadataBase: new URL("https://translate.io.vn"),
    title: {
      default: copy.defaultTitle,
      template: "%s | SubtitleAI",
    },
    description: copy.description,
    keywords: copy.keywords,
    authors: [{ name: "SubtitleAI Team" }],
    creator: "SubtitleAI Team",
    manifest: "/manifest.json",
    alternates: {
      canonical: copy.canonical,
    },
    openGraph: {
      title: copy.defaultTitle,
      description: copy.description,
      url: copy.canonical,
      siteName: "SubtitleAI",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: copy.ogAlt,
        },
      ],
      locale: copy.ogLocale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: copy.defaultTitle,
      description: copy.twitterDescription,
      images: ["/og-image.jpg"],
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon/icon-192.png", sizes: "192x192", type: "image/png" },
      ],
      apple: [
        { url: "/favicon/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
      shortcut: "/favicon.ico",
    },
  };
}

interface RootShellProps {
  locale: Locale;
  children: React.ReactNode;
}

/**
 * Shared root document shell for localized route groups.
 */
export function RootShell({ locale, children }: RootShellProps) {
  return (
    <html
      lang={locale}
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      {/* RootShell is shared by app/(en)/layout.tsx and app/(vi)/layout.tsx; App Router requires a raw <head> for the pre-paint theme script. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: PROVIDER_KEY_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased selection:bg-primary/15 selection:text-foreground">
        <ThemeProvider defaultTheme="system">
          <I18nProvider defaultLocale={locale} routeLocale={locale}>
            <div className="min-h-screen flex flex-col">
              <AppHeader />
              <main className="flex-1">{children}</main>
              <AppFooter />
            </div>
            <KeyboardShortcuts />
            <AnalyticsConsentBanner />
            <GoogleAnalytics />
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

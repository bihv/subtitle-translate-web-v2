import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/lib/i18n/I18nContext";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://translate.io.vn"),
  title: {
    default: "SubtitleAI - Free AI Subtitle Translator",
    template: "%s | SubtitleAI",
  },
  description:
    "Translate SRT, VTT, and ASS subtitles into multiple languages using AI (Google Gemini, OpenRouter). Free, fast, and 100% browser-based subtitle translation tool.",
  keywords: [
    "subtitle translator",
    "ai subtitle",
    "srt translator",
    "vtt translator",
    "ass translator",
    "translate subtitles",
    "gemini ai",
    "openrouter",
    "subtitle translation",
  ],
  authors: [{ name: "SubtitleAI Team" }],
  creator: "SubtitleAI Team",
  manifest: "/manifest.json",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "SubtitleAI - Free AI Subtitle Translator",
    description:
      "Translate SRT, VTT, and ASS subtitles into multiple languages using AI (Google Gemini, OpenRouter). Free, fast, and 100% browser-based.",
    url: "/",
    siteName: "SubtitleAI",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SubtitleAI - AI Subtitle Translator",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SubtitleAI - Free AI Subtitle Translator",
    description:
      "Translate SRT, VTT, and ASS subtitles into multiple languages using AI (Google Gemini, OpenRouter).",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased selection:bg-primary/15 selection:text-foreground">
        <ThemeProvider defaultTheme="system">
          <I18nProvider>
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

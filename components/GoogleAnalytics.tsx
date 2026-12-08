"use client";

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import { GA_MEASUREMENT_ID } from '@/lib/analytics';
import { ANALYTICS_CONSENT_STORAGE_KEY } from '@/lib/consent';

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function isLocalhostHostname(hostname: string): boolean {
  return (
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '[::1]'
  );
}

/**
 * Loads gtag.js with Google Consent Mode v2 defaults and tracks SPA route transitions.
 * Skips loading on localhost / 127.0.0.1 unless NEXT_PUBLIC_GA_DEBUG === 'true'.
 */
export default function GoogleAnalytics() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot
  );
  const pathname = usePathname();
  const previousPathnameRef = useRef<string | null>(null);

  const isDebugMode = process.env.NEXT_PUBLIC_GA_DEBUG === 'true';
  const shouldLoadGA =
    mounted &&
    Boolean(GA_MEASUREMENT_ID) &&
    (isDebugMode || !isLocalhostHostname(window.location.hostname));

  useEffect(() => {
    if (!shouldLoadGA) return;

    // Skip initial mount because gtag('config') fires the initial page_view
    if (previousPathnameRef.current === null) {
      previousPathnameRef.current = pathname;
      return;
    }

    if (previousPathnameRef.current === pathname) return;
    previousPathnameRef.current = pathname;

    if (typeof window.gtag === 'function') {
      const search = window.location.search;
      const pagePath = search ? `${pathname}${search}` : pathname;
      window.gtag('event', 'page_view', {
        page_path: pagePath,
        page_location: window.location.href,
        page_title: document.title,
      });
    }
  }, [pathname, shouldLoadGA]);

  if (!shouldLoadGA) return null;

  return (
    <>
      <Script id="google-analytics-consent" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          window.gtag = gtag;
          var analyticsStorage = 'denied';
          try {
            if (localStorage.getItem(${JSON.stringify(ANALYTICS_CONSENT_STORAGE_KEY)}) === 'granted') {
              analyticsStorage = 'granted';
            }
          } catch (e) {}
          gtag('consent', 'default', {
            analytics_storage: analyticsStorage,
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied',
          });
          gtag('js', new Date());
          gtag('config', ${JSON.stringify(GA_MEASUREMENT_ID)}, {
            anonymize_ip: true,
          });
        `}
      </Script>

      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
        id="ga-script"
      />
    </>
  );
}

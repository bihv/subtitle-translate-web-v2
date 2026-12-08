"use client";

import Script from 'next/script';
import { useSyncExternalStore } from 'react';
import { GA_MEASUREMENT_ID } from '@/lib/analytics';
import {
  getAnalyticsConsent,
  subscribeAnalyticsConsent,
  type AnalyticsConsentStatus,
} from '@/lib/consent';

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;
const getServerConsentSnapshot = (): AnalyticsConsentStatus => 'unset';

export default function GoogleAnalytics() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot
  );
  const consent = useSyncExternalStore(
    subscribeAnalyticsConsent,
    getAnalyticsConsent,
    getServerConsentSnapshot
  );

  if (!mounted || !GA_MEASUREMENT_ID || consent !== 'granted') return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="lazyOnload"
        id="ga-script"
      />

      <Script id="google-analytics" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', {
            anonymize_ip: true,
            page_title: document.title,
            page_path: window.location.pathname + window.location.search
          });
        `}
      </Script>
    </>
  );
}

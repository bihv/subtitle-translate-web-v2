"use client";

import SubtitleTranslator from "@/components/SubtitleTranslator";
import { useSessionTracking } from "@/lib/analytics";

export default function Home() {
  useSessionTracking();

  return (
    <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <section id="translator" className="scroll-mt-20">
        <SubtitleTranslator />
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import FormatLandingPage from "@/components/FormatLandingPage";
import {
  getFormatPageMetadata,
  getFormatPageProps,
} from "@/lib/landing/formatPages";

export const metadata: Metadata = getFormatPageMetadata("bilingual", "en");

export default function BilingualSubtitlesPage() {
  return <FormatLandingPage {...getFormatPageProps("bilingual", "en")} />;
}

import type { Metadata } from "next";
import FormatLandingPage from "@/components/FormatLandingPage";
import {
  getFormatPageMetadata,
  getFormatPageProps,
} from "@/lib/landing/formatPages";

export const metadata: Metadata = getFormatPageMetadata("bilingual", "vi");

export default function ViBilingualSubtitlesPage() {
  return <FormatLandingPage {...getFormatPageProps("bilingual", "vi")} />;
}

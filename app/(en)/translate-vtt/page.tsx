import type { Metadata } from "next";
import FormatLandingPage from "@/components/FormatLandingPage";
import {
  getFormatPageMetadata,
  getFormatPageProps,
} from "@/lib/landing/formatPages";

export const metadata: Metadata = getFormatPageMetadata("vtt", "en");

export default function TranslateVttPage() {
  return <FormatLandingPage {...getFormatPageProps("vtt", "en")} />;
}

import type { Metadata } from "next";
import FormatLandingPage from "@/components/FormatLandingPage";
import {
  getFormatPageMetadata,
  getFormatPageProps,
} from "@/lib/landing/formatPages";

export const metadata: Metadata = getFormatPageMetadata("srt", "en");

export default function TranslateSrtPage() {
  return <FormatLandingPage {...getFormatPageProps("srt", "en")} />;
}

import type { Metadata } from "next";
import FormatLandingPage from "@/components/FormatLandingPage";
import {
  getFormatPageMetadata,
  getFormatPageProps,
} from "@/lib/landing/formatPages";

export const metadata: Metadata = getFormatPageMetadata("ass", "en");

export default function TranslateAssPage() {
  return <FormatLandingPage {...getFormatPageProps("ass", "en")} />;
}

import type { Metadata } from "next";
import FormatLandingPage from "@/components/FormatLandingPage";
import {
  getFormatPageMetadata,
  getFormatPageProps,
} from "@/lib/landing/formatPages";

export const metadata: Metadata = getFormatPageMetadata("ass", "vi");

export default function ViTranslateAssPage() {
  return <FormatLandingPage {...getFormatPageProps("ass", "vi")} />;
}

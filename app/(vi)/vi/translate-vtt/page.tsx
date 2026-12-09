import type { Metadata } from "next";
import FormatLandingPage from "@/components/FormatLandingPage";
import {
  getFormatPageMetadata,
  getFormatPageProps,
} from "@/lib/landing/formatPages";

export const metadata: Metadata = getFormatPageMetadata("vtt", "vi");

export default function ViTranslateVttPage() {
  return <FormatLandingPage {...getFormatPageProps("vtt", "vi")} />;
}

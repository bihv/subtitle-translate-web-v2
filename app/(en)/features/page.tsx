import type { Metadata } from "next";
import FormatLandingPage from "@/components/FormatLandingPage";
import {
  getFormatPageMetadata,
  getFormatPageProps,
} from "@/lib/landing/formatPages";

export const metadata: Metadata = getFormatPageMetadata("features", "en");

export default function FeaturesPage() {
  return <FormatLandingPage {...getFormatPageProps("features", "en")} />;
}

import type { Metadata } from "next";
import FormatLandingPage from "@/components/FormatLandingPage";
import {
  getFormatPageMetadata,
  getFormatPageProps,
} from "@/lib/landing/formatPages";

export const metadata: Metadata = getFormatPageMetadata("features", "vi");

export default function ViFeaturesPage() {
  return <FormatLandingPage {...getFormatPageProps("features", "vi")} />;
}

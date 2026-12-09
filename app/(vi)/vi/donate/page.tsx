import type { Metadata } from "next";
import DonatePageClient from "@/components/pages/DonatePageClient";
import { getSubpageMetadata } from "@/lib/subpageMetadata";

export const metadata: Metadata = getSubpageMetadata("donate", "vi");

export default function ViDonatePage() {
  return <DonatePageClient />;
}

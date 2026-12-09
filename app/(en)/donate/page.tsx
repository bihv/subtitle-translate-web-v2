import type { Metadata } from "next";
import DonatePageClient from "@/components/pages/DonatePageClient";
import { getSubpageMetadata } from "@/lib/subpageMetadata";

export const metadata: Metadata = getSubpageMetadata("donate", "en");

export default function DonatePage() {
  return <DonatePageClient />;
}

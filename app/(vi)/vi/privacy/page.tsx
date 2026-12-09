import type { Metadata } from "next";
import PrivacyPageClient from "@/components/pages/PrivacyPageClient";
import { getSubpageMetadata } from "@/lib/subpageMetadata";

export const metadata: Metadata = getSubpageMetadata("privacy", "vi");

export default function ViPrivacyPolicyPage() {
  return <PrivacyPageClient />;
}

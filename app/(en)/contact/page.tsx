import type { Metadata } from "next";
import ContactPageClient from "@/components/pages/ContactPageClient";
import { getSubpageMetadata } from "@/lib/subpageMetadata";

export const metadata: Metadata = getSubpageMetadata("contact", "en");

export default function ContactPage() {
  return <ContactPageClient />;
}

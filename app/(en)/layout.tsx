import type { Metadata } from "next";
import { buildRootMetadata, RootShell } from "@/components/RootShell";

export const metadata: Metadata = buildRootMetadata("en");

export default function EnRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <RootShell locale="en">{children}</RootShell>;
}

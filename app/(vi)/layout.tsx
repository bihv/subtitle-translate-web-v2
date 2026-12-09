import type { Metadata } from "next";
import { buildRootMetadata, RootShell } from "@/components/RootShell";

export const metadata: Metadata = buildRootMetadata("vi");

export default function ViRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <RootShell locale="vi">{children}</RootShell>;
}

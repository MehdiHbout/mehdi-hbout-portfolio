import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("fr");

export default function FrenchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

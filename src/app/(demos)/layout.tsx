import type { Metadata } from "next";

// Concept pages, reached from the case studies. They look like client sites, so they stay
// out of search results.
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function DemosLayout({ children }: { children: React.ReactNode }) {
  return children;
}

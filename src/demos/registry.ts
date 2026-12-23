/**
 * Landing pages designed for the case studies, at /demo/<slug>. They are DotGrey concepts,
 * not the clients' own websites: every page carries the DemoBar that says so, and the
 * (demos) layout keeps them out of search results.
 */
export const demos: Record<string, { name: string }> = {
  workday: { name: "Twotap" },
  "verda-botanics": { name: "Verda Botanics" },
  "kestrel-athletics": { name: "Kestrel Athletics" },
  "hakkas-dine": { name: "Hakka's Dine" },
  "northline-logistics": { name: "Northline Logistics" },
  "medicove-intl": { name: "Medicove" },
  "fintech-pro": { name: "Fintech Pro" },
  "parallel-labs": { name: "Parallel Labs" },
  "aurora-health": { name: "Aurora Health" },
};

export const demoPath = (slug: string) => (slug in demos ? `/demo/${slug}` : undefined);

/**
 * Real screenshots, for projects that have them. ProjectMockup shows these instead of the
 * drawn concept visuals; the order matches its frames (hero, mobile, detail, overview).
 */
export const SHOTS: Record<string, { src: string; alt: string }[]> = {
  "parts-pilot": [
    { src: "/shots/parts-pilot/hero.webp", alt: "PartsPilot homepage with a golden chain sprocket between the words Parts and Pilot" },
    { src: "/shots/parts-pilot/phones.webp", alt: "PartsPilot on two phones: the homepage and the parts counter" },
    { src: "/shots/parts-pilot/counter.webp", alt: "The parts counter: product cards beside a running bill" },
    { src: "/shots/parts-pilot/catalog.webp", alt: "The parts catalogue showing a brake disc with stock level" },
  ],
};

import type { Metadata } from "next";
import localFont from "next/font/local";
import { DemoBar } from "@/demos/DemoBar";
import { Aurora } from "@/demos/aurora-health/Aurora";
import s from "@/demos/aurora-health/page.module.css";

// Latin files only (SIL OFL): next/font/google would copy ~500 Japanese slices into the static export.
const zen = localFont({
  src: [
    { path: "../../../../demos/aurora-health/fonts/zen-maru-latin-300.woff2", weight: "300" },
    { path: "../../../../demos/aurora-health/fonts/zen-maru-latin-400.woff2", weight: "400" },
    { path: "../../../../demos/aurora-health/fonts/zen-maru-latin-500.woff2", weight: "500" },
    { path: "../../../../demos/aurora-health/fonts/zen-maru-latin-700.woff2", weight: "700" },
  ],
  variable: "--font-au",
  display: "swap",
});

export const metadata: Metadata = {
  title: { absolute: "Aurora Health — concept by DotGrey Digital" },
  description:
    "A concept landing page for a fictional wellbeing brand: a wind-down planner that changes the northern lights, a breathing guide, and a weekly letter built from twelve modules.",
};

export default function Page() {
  return (
    <div className={`${zen.variable} ${s.page}`}>
      <DemoBar slug="aurora-health" note="A fictional wellbeing brand. Not affiliated with any healthcare provider." />
      <Aurora />
    </div>
  );
}

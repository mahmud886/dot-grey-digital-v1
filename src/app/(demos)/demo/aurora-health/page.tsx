import type { Metadata } from "next";
import { Zen_Maru_Gothic } from "next/font/google";
import { DemoBar } from "@/demos/DemoBar";
import { Aurora } from "@/demos/aurora-health/Aurora";
import s from "@/demos/aurora-health/page.module.css";

const zen = Zen_Maru_Gothic({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "700"],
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

import type { Metadata } from "next";
import { Albert_Sans, Rufina } from "next/font/google";
import { DemoBar } from "@/demos/DemoBar";
import { Verda } from "@/demos/verda-botanics/Verda";
import s from "@/demos/verda-botanics/page.module.css";

const display = Rufina({ subsets: ["latin"], weight: ["400"], variable: "--vb-display" });
const body = Albert_Sans({ subsets: ["latin"], variable: "--vb-body" });

export const metadata: Metadata = {
  title: { absolute: "Verda Botanics — concept by DotGrey Digital" },
  description:
    "Concept site for Verda Botanics, a skincare brand that releases one plant-led drop each season and changes its whole palette with it.",
};

export default function VerdaBotanicsPage() {
  return (
    <div className={`${s.page} ${display.variable} ${body.variable}`}>
      <DemoBar slug="verda-botanics" />
      <Verda />
    </div>
  );
}

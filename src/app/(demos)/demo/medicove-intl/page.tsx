import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next } from "next/font/google";
import { DemoBar } from "@/demos/DemoBar";
import { Medicove } from "@/demos/medicove-intl/Medicove";
import s from "@/demos/medicove-intl/page.module.css";

const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin", "latin-ext"],
  variable: "--font-med",
  display: "swap",
});

export const metadata: Metadata = {
  title: { absolute: "Medicove — concept by DotGrey Digital" },
  description:
    "A concept landing page for Medicove: patient onboarding cut from eleven steps to four, with a working sample flow and reading options that apply to the whole page.",
};

export default function Page() {
  return (
    <div className={`${atkinson.variable} ${s.page}`}>
      <DemoBar slug="medicove-intl" />
      <Medicove />
    </div>
  );
}

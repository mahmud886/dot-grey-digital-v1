import type { Metadata } from "next";
import { Overpass } from "next/font/google";
import { DemoBar } from "@/demos/DemoBar";
import { Northline } from "@/demos/northline-logistics/Northline";
import s from "@/demos/northline-logistics/page.module.css";

const overpass = Overpass({ subsets: ["latin", "latin-ext"], variable: "--font-nl", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: "Northline Logistics — concept by DotGrey Digital" },
  description:
    "A concept landing page for Northline Logistics: a typographic freight identity with vehicle livery, a working route planner and a sample shipment tracker.",
};

export default function Page() {
  return (
    <div className={`${overpass.variable} ${s.page}`}>
      <DemoBar slug="northline-logistics" />
      <Northline />
    </div>
  );
}

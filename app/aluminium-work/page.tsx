import type { Metadata } from "next";
import ServiceDetailPageClient from "@/components/ServiceDetailPageClient";
import { SERVICE_PAGES } from "@/lib/servicePagesData";

export const metadata: Metadata = {
  title: "Slimline Aluminium Work & Euro-Groove Systems | Nüform",
  description:
    "Slimline aluminium sliding doors, acoustic glass office partitions, thermal-break casement windows, anodized wardrobe profiles, and exterior louvers by Nüform.",
};

export default function AluminiumWorkPage() {
  return <ServiceDetailPageClient config={SERVICE_PAGES["aluminium-work"]} />;
}

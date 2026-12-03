import type { Metadata } from "next";
import ServiceDetailPageClient from "@/components/ServiceDetailPageClient";
import { SERVICE_PAGES } from "@/lib/servicePagesData";

export const metadata: Metadata = {
  title: "Toughened Glass & Structural Glazing Works | Nüform",
  description:
    "Frameless shower cubicles, fluted and bronze-tinted glass partitions, laminated staircase balustrades, back-painted kitchen glass, and storefront glazing by Nüform.",
};

export default function ToughenedGlassPage() {
  return <ServiceDetailPageClient config={SERVICE_PAGES["toughened-glass"]} />;
}

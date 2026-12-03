import type { Metadata } from "next";
import ServiceDetailPageClient from "@/components/ServiceDetailPageClient";
import { SERVICE_PAGES } from "@/lib/servicePagesData";

export const metadata: Metadata = {
  title: "PVC & uPVC Architectural Doors, Windows & Louvers | Nüform",
  description:
    "Steel-reinforced acoustic uPVC sliding & casement windows, waterproof PVC modular vanities, fluted WPC wall louvers, and termite-proof uPVC doors by Nüform.",
};

export default function PvcUpvcWorksPage() {
  return <ServiceDetailPageClient config={SERVICE_PAGES["pvc-upvc-works"]} />;
}

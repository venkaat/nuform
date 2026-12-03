import type { Metadata } from "next";
import ServiceDetailPageClient from "@/components/ServiceDetailPageClient";
import { SERVICE_PAGES } from "@/lib/servicePagesData";

export const metadata: Metadata = {
  title: "False Ceiling & Architectural Lighting Designs | Nüform",
  description:
    "Explore Gypsum Cove, Charcoal Matte, Commercial Greenery, Magnetic Track, and Acoustic Starlight false ceiling designs by Nüform.",
};

export default function FalseCeilingPage() {
  return <ServiceDetailPageClient config={SERVICE_PAGES["false-ceiling"]} />;
}

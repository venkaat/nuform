import type { Metadata } from "next";
import ServiceDetailPageClient from "@/components/ServiceDetailPageClient";
import { SERVICE_PAGES } from "@/lib/servicePagesData";

export const metadata: Metadata = {
  title: "Soundproofing Studio & Acoustic Isolation | Nüform",
  description:
    "STC-55+ vocal and podcast recording booths, checkered acoustic PET felt walls, sealed acoustic studio doors, and Dolby Atmos private cinema soundproofing by Nüform.",
};

export default function SoundproofingStudioPage() {
  return <ServiceDetailPageClient config={SERVICE_PAGES["soundproofing-studio"]} />;
}

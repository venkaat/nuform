import type { Metadata } from "next";
import ServiceDetailPageClient from "@/components/ServiceDetailPageClient";
import { SERVICE_PAGES } from "@/lib/servicePagesData";

export const metadata: Metadata = {
  title: "ACP Cladding & Exterior Facade Engineering | Nüform",
  description:
    "FR-grade PVDF Aluminium Composite Panel storefront cladding, 3D backlit signage facades, glass-ACP combinations, and textured architectural cladding by Nüform.",
};

export default function AcpCladdingPage() {
  return <ServiceDetailPageClient config={SERVICE_PAGES["acp-cladding"]} />;
}

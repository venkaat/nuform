"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChefHat,
  Tv,
  Sun,
  Lightbulb,
  Film,
  Maximize2,
  Hammer,
  Building2,
  Columns,
  Sparkles,
  Layers,
  Sliders,
  ArrowRight,
  Scan,
  Palette,
  Key,
  CheckCircle2
} from "lucide-react";
import { CLIENT_SERVICES, ServiceItem } from "@/lib/servicesData";

export const DETAILED_SERVICES = CLIENT_SERVICES;

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

const SERVICE_ICONS: Record<string, React.ElementType> = {
  "modular-kitchen": ChefHat,
  "tv-unit-wall-panelling": Tv,
  "balcony-sitout": Sun,
  "false-ceiling-lighting": Lightbulb,
  "home-theatre": Film,
  "toughened-glass": Maximize2,
  "aluminium-fabrication": Hammer,
  "acp-cladding": Building2,
  "structural-glazing": Columns,
  "sign-boards": Sparkles,
  "exterior-roofing": Layers,
  "blinds-and-curtains": Sliders,
};

const RITUAL_STEPS = [
  {
    number: "01",
    title: "Spatial Scan & 3D Walkthrough",
    desc: "Laser precision site measurement, lifestyle consultation & photorealistic 3D virtual preview.",
    icon: Scan,
    highlight: "Zero Guesswork",
  },
  {
    number: "02",
    title: "Sensory Material Curation",
    desc: "Tactile touch-and-feel of teak veneers, Calacatta quartz slabs, and luxury drapery fabrics.",
    icon: Palette,
    highlight: "Curated Swatches",
  },
  {
    number: "03",
    title: "Precision Modular Crafting",
    desc: "Factory-engineered joinery with German Blum hardware and anti-termite marine plywood.",
    icon: Hammer,
    highlight: "10-Year Warranty",
  },
  {
    number: "04",
    title: "Turnkey Handover & Styling",
    desc: "Dust-free on-site installation, smart automation pairing, and deep clean ready for living.",
    icon: Key,
    highlight: "45-Day Timeline",
  },
];

const SERVICE_PAGE_HREFS: Record<string, string> = {
  "modular-kitchen": "/modular-kitchen",
  "false-ceiling-lighting": "/false-ceiling",
  "home-theatre": "/soundproofing-studio",
  "toughened-glass": "/toughened-glass",
  "aluminium-fabrication": "/aluminium-work",
  "acp-cladding": "/acp-cladding",
};

const SERVICE_GUIDE_PILLS = [
  { href: "/modular-kitchen", label: "Modular Kitchen (6 Types)" },
  { href: "/false-ceiling", label: "False Ceiling" },
  { href: "/aluminium-work", label: "Aluminium Work" },
  { href: "/toughened-glass", label: "Toughened Glass" },
  { href: "/soundproofing-studio", label: "Soundproofing Studio" },
  { href: "/acp-cladding", label: "ACP Cladding" },
  { href: "/pvc-upvc-works", label: "PVC & uPVC Works" },
];

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"all" | "interior" | "exterior" | "curtains">("all");
  const [activeStep, setActiveStep] = useState(0);

  const filteredServices =
    activeTab === "all"
      ? CLIENT_SERVICES
      : CLIENT_SERVICES.filter((s) => s.category === activeTab);

  return (
    <section id="services" className="py-24 bg-white text-[#121110] relative overflow-hidden border-t border-[#EAE7E1]">
      {/* Background Decorative Radial Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C8A265]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#A85A32]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* THE NUFORM RITUAL (PROCESS SECTION) */}
        <div id="ritual" className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#A85A32] block mb-2">
              THE 4-STEP METHODOLOGY
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#121110] font-sans">
              The Nuform Architectural Ritual
            </h2>
            <p className="text-[#66615B] text-sm mt-3 leading-relaxed font-medium">
              Every home & commercial project follows our disciplined four-phase sensory execution pipeline for complete peace of mind.
            </p>
            <div className="w-16 h-1 bg-gradient-to-r from-[#121110] via-[#C8A265] to-[#A85A32] mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {RITUAL_STEPS.map((step, idx) => {
              const StepIcon = step.icon;
              const isSelected = activeStep === idx;
              return (
                <div
                  key={step.number}
                  onClick={() => setActiveStep(idx)}
                  className={`p-6 rounded-3xl transition-all duration-300 cursor-pointer border relative overflow-hidden flex flex-col justify-between ${
                    isSelected
                      ? "bg-white border-2 border-[#121110] shadow-lg scale-105 ring-1 ring-[#121110]"
                      : "bg-[#FAFAF8] border-[#EAE7E1] hover:border-[#121110]/30 hover:bg-white shadow-xs"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-black font-mono text-[#A85A32]">
                        {step.number}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#EAE7E1] flex items-center justify-center text-[#121110] shadow-xs">
                        <StepIcon className="w-5 h-5" />
                      </div>
                    </div>

                    <span className="inline-block text-[9px] font-bold uppercase tracking-widest text-[#121110] bg-white px-2.5 py-1 rounded-full mb-3 border border-[#EAE7E1] shadow-xs">
                      {step.highlight}
                    </span>

                    <h3 className="text-base font-bold text-[#121110] mb-2 leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#66615B] leading-relaxed font-normal">
                      {step.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-[#EAE7E1] flex items-center gap-1.5 text-[11px] font-bold text-[#A85A32]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Phase Guaranteed</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION TITLE FOR SERVICES */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#A85A32] block mb-2">
            ARCHITECTURAL & INTERIOR DISCIPLINES
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-[#121110] font-sans">
            Comprehensive Services
          </h2>
          <p className="text-[#66615B] text-sm mt-3 leading-relaxed font-medium">
            End-to-end turnkey interior, exterior facade engineering, and custom blinds crafted with precision in Chennai.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-[#121110] via-[#C8A265] to-[#A85A32] mx-auto mt-4 rounded-full shadow-xs" />
        </div>

        {/* CATEGORY FILTER TABS (Interior, Exterior, Curtains/Blinds) */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-12">
          {[
            { id: "all", label: "All Disciplines (12)" },
            { id: "interior", label: "Interior Architecture (7)" },
            { id: "exterior", label: "Exterior Facade (4)" },
            { id: "curtains", label: "Curtains & Blinds" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as "all" | "interior" | "exterior" | "curtains")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#121110] text-white shadow-md scale-105"
                  : "bg-[#FAFAF8] text-[#66615B] border border-[#EAE7E1] hover:text-[#121110] hover:border-[#121110]/30 shadow-xs"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* DEDICATED ARCHITECTURAL GUIDES BAR */}
        <div className="mb-10 flex items-center justify-center gap-2 flex-wrap">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#A85A32] mr-1">
            EXPLORE GUIDES:
          </span>
          {SERVICE_GUIDE_PILLS.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className="px-3.5 py-1.5 rounded-full bg-white border border-[#EAE7E1] hover:border-[#A85A32] hover:bg-[#FAFAF8] text-[11px] font-bold text-[#121110] hover:text-[#A85A32] transition-all shadow-2xs"
            >
              {guide.label} &rarr;
            </Link>
          ))}
        </div>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredServices.map((service) => {
            const IconComp = SERVICE_ICONS[service.id] || Sparkles;
            const pageHref = SERVICE_PAGE_HREFS[service.id] || service.pageHref;
            return (
              <div
                key={service.id}
                onClick={() => (pageHref ? router.push(pageHref) : onSelectService(service.title))}
                className="bg-[#FAFAF8] border border-[#EAE7E1] rounded-3xl overflow-hidden hover:border-[#A85A32]/60 hover:bg-white transition-all duration-300 group cursor-pointer hover:shadow-xl flex flex-col justify-between hover:-translate-y-1.5"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-900">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-white/95 backdrop-blur-md border border-[#EAE7E1] flex items-center justify-center text-[#121110] group-hover:bg-[#121110] group-hover:text-white transition-all shadow-xs">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#A85A32] bg-white/95 backdrop-blur-md border border-[#EAE7E1] px-3 py-1 rounded-full shadow-xs">
                        {service.tag}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 pb-0">
                    <span className="text-[10px] text-[#66615B] uppercase tracking-widest font-semibold block mb-1">
                      {service.categoryLabel}
                    </span>
                    <h3 className="text-lg font-bold text-[#121110] group-hover:text-[#A85A32] transition-colors mb-2">
                      {service.title}
                    </h3>
                    <p className="text-xs text-[#66615B] leading-relaxed font-normal">
                      {service.fullDesc}
                    </p>
                  </div>
                </div>

                <div className="m-6 mt-5 pt-4 border-t border-[#EAE7E1] flex items-center justify-between text-xs font-bold text-[#121110] group-hover:text-[#A85A32]">
                  {pageHref ? (
                    <Link
                      href={pageHref}
                      onClick={(e) => e.stopPropagation()}
                      className="tracking-wider uppercase text-[11px] text-[#A85A32] hover:underline"
                    >
                      EXPLORE FULL GUIDE
                    </Link>
                  ) : (
                    <span className="tracking-wider uppercase text-[11px]">BOOK THIS SERVICE</span>
                  )}
                  <ArrowRight className="w-4 h-4 text-[#A85A32] transform group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

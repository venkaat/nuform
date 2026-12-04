"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import SearchModal from "@/components/SearchModal";
import ConsultationModal from "@/components/ConsultationModal";
import type { ServicePageConfig } from "@/lib/servicePagesData";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Ruler,
  Home,
  Layers,
  ShieldCheck,
  Sparkles,
  Clock,
} from "lucide-react";

interface ServiceDetailPageClientProps {
  config: ServicePageConfig;
}

const OTHER_SERVICE_GUIDES = [
  { href: "/modular-kitchen", label: "Modular Kitchen" },
  { href: "/false-ceiling", label: "False Ceiling" },
  { href: "/aluminium-work", label: "Aluminium Work" },
  { href: "/toughened-glass", label: "Toughened Glass" },
  { href: "/soundproofing-studio", label: "Soundproofing Studio" },
  { href: "/acp-cladding", label: "ACP Cladding" },
  { href: "/pvc-upvc-works", label: "PVC & uPVC Works" },
];

export default function ServiceDetailPageClient({
  config,
}: ServiceDetailPageClientProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(
    config.consultationDefault
  );

  const handleOpenConsultation = (serviceName?: string) => {
    setSelectedService(serviceName || config.consultationDefault);
    setIsConsultationOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#121110] font-sans antialiased selection:bg-[#C8A265]/30 selection:text-[#121110]">
      {/* Fixed Shared Header */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <Header
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenConsultation={handleOpenConsultation}
        />
      </div>

      <main className="flex-1 pt-28 sm:pt-32">
        {/* HERO SECTION */}
        <section className="relative bg-gradient-to-b from-[#F7F6F2] via-[#FAFAF8] to-white border-b border-[#EAE7E1] py-14 sm:py-20 overflow-hidden">
          <div className="absolute -top-24 left-1/4 w-96 h-96 bg-[#C8A265]/12 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#A85A32]/8 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#66615B] hover:text-[#A85A32] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Nüform Home</span>
              </Link>

              <div className="flex flex-wrap gap-1.5">
                {OTHER_SERVICE_GUIDES.map((guide) => {
                  const isCurrent = guide.href === `/${config.slug}`;
                  return (
                    <Link
                      key={guide.href}
                      href={guide.href}
                      className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider border transition-all ${
                        isCurrent
                          ? "bg-[#121110] text-[#C8A265] border-[#121110]"
                          : "bg-white text-[#66615B] border-[#EAE7E1] hover:text-[#121110] hover:border-[#C8A265]"
                      }`}
                    >
                      {guide.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#EAE7E1] shadow-2xs">
                  <Layers className="w-3.5 h-3.5 text-[#A85A32]" />
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#A85A32]">
                    {config.eyebrow}
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#121110] leading-[1.03]">
                  {config.titleLine1}{" "}
                  <span className="bg-gradient-to-r from-[#A85A32] via-[#C8A265] to-[#121110] bg-clip-text text-transparent">
                    {config.titleHighlight}
                  </span>
                  {config.titleLine2 ? ` ${config.titleLine2}` : ""}
                </h1>

                <p className="text-sm sm:text-base text-[#45403B] leading-relaxed font-medium max-w-2xl">
                  {config.subtitle}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {config.variants.map((variant) => (
                    <a
                      key={variant.id}
                      href={`#${variant.id}`}
                      className="px-3.5 py-2 rounded-full bg-white hover:bg-[#121110] hover:text-white border border-[#EAE7E1] text-[11px] font-extrabold uppercase tracking-wider text-[#121110] transition-all shadow-2xs"
                    >
                      {variant.number} · {variant.title}
                    </a>
                  ))}
                </div>
              </div>

              {/* Right Quick Engineering Card */}
              <div className="lg:col-span-5 bg-[#121110] text-white rounded-3xl p-6 sm:p-8 border border-[#2E2924] shadow-2xl space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#C8A265]">
                    {config.heroCardEyebrow}
                  </span>
                  <ShieldCheck className="w-4 h-4 text-[#C8A265]" />
                </div>

                <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight leading-snug">
                  {config.heroCardTitle}
                </h2>

                <div className="space-y-3 text-xs text-[#DED6C9]">
                  {config.standards.map((std) => (
                    <div key={std.title} className="flex items-start gap-2.5">
                      <Sparkles className="w-4 h-4 text-[#C8A265] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">{std.title}:</strong> {std.desc}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenConsultation(config.consultationDefault)}
                  className="w-full bg-[#A85A32] hover:bg-[#C8A265] hover:text-[#121110] text-white py-3.5 px-6 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <span>Book Free Site Audit & 3D Preview</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ARCHITECTURAL VARIANTS */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
            {config.variants.map((variant, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <article
                  key={variant.id}
                  id={variant.id}
                  className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-3xl border border-[#EAE7E1] bg-[#FAFAF8] p-5 sm:p-8 lg:p-10 shadow-xs"
                >
                  {/* Image Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#EAE7E1] bg-neutral-900 shadow-lg group">
                      <img
                        src={variant.image}
                        alt={variant.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-[#121110]/90 backdrop-blur-md border border-[#C8A265]/40 text-[10px] font-mono font-black uppercase tracking-widest text-[#C8A265]">
                          SYSTEM {variant.number} / 0{config.variants.length}
                        </span>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-white/95 bg-black/55 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15">
                          {variant.tagline}
                        </span>
                      </div>
                    </div>

                    {/* Quick Specs Bar */}
                    <div className="grid grid-cols-2 gap-3 mt-4">
                      <div className="bg-white border border-[#EAE7E1] rounded-2xl p-3.5">
                        <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#A85A32] mb-1">
                          <Ruler className="w-3.5 h-3.5" />
                          <span>Technical Spec</span>
                        </div>
                        <p className="text-xs font-bold text-[#121110]">
                          {variant.specsLabel}
                        </p>
                      </div>
                      <div className="bg-white border border-[#EAE7E1] rounded-2xl p-3.5">
                        <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#A85A32] mb-1">
                          <Home className="w-3.5 h-3.5" />
                          <span>Best Suited For</span>
                        </div>
                        <p className="text-xs font-bold text-[#121110]">
                          {variant.bestFor}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#A85A32] block mb-1.5">
                          SPECIFICATION {variant.number} · {variant.performanceRating.toUpperCase()}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#121110] leading-tight">
                          {variant.title}
                        </h2>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#EAE7E1] text-[10px] font-mono font-bold text-[#121110]">
                        <Clock className="w-3 h-3 text-[#A85A32]" />
                        {variant.turnaround}
                      </span>
                    </div>

                    <p className="text-sm text-[#45403B] leading-relaxed font-medium">
                      {variant.overview}
                    </p>
                    <p className="text-xs text-[#66615B] leading-relaxed border-l-2 border-[#C8A265] pl-3.5">
                      <strong className="text-[#121110]">Indian Context:</strong>{" "}
                      {variant.indianContext}
                    </p>

                    {/* Pros & Considerations */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      <div className="bg-white rounded-2xl p-4 border border-[#EAE7E1]">
                        <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#121110] mb-2.5 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-[#A85A32]" />
                          <span>Key Advantages</span>
                        </h3>
                        <ul className="space-y-2 text-xs text-[#45403B]">
                          {variant.pros.map((pro) => (
                            <li key={pro} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#A85A32] mt-1.5 shrink-0" />
                              <span>{pro}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-white rounded-2xl p-4 border border-[#EAE7E1]">
                        <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#121110] mb-2.5 flex items-center gap-1.5">
                          <AlertCircle className="w-4 h-4 text-[#C8A265]" />
                          <span>Considerations</span>
                        </h3>
                        <ul className="space-y-2 text-xs text-[#66615B]">
                          {variant.cons.map((con) => (
                            <li key={con} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#C8A265] mt-1.5 shrink-0" />
                              <span>{con}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Nuform Pro Tip */}
                    <div className="bg-[#121110] text-white rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <span className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#C8A265] block">
                          NÜFORM ARCHITECT TIP
                        </span>
                        <p className="text-xs text-[#EBE5DA]/90 leading-relaxed">
                          {variant.nuformTip}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleOpenConsultation(variant.consultationTopic)
                        }
                        className="shrink-0 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#C8A265] hover:bg-white text-[#121110] text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer"
                      >
                        <span>Request Quote</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* COMPARISON MATRIX */}
        <section className="py-16 sm:py-20 bg-[#FAFAF8] border-t border-[#EAE7E1]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#A85A32] block mb-2">
                SPECIFICATION MATRIX
              </span>
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#121110]">
                Compare Systems & Turnaround
              </h2>
            </div>

            <div className="overflow-x-auto rounded-3xl border border-[#EAE7E1] bg-white shadow-sm">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="bg-[#121110] text-white text-[10px] font-extrabold uppercase tracking-widest">
                    <th className="py-4 px-5">System</th>
                    <th className="py-4 px-5">Ideal Application</th>
                    <th className="py-4 px-5">Engineering Spec</th>
                    <th className="py-4 px-5">Performance</th>
                    <th className="py-4 px-5">Timeline</th>
                    <th className="py-4 px-5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE7E1] text-xs">
                  {config.variants.map((variant) => (
                    <tr
                      key={variant.id}
                      className="hover:bg-[#FAFAF8] transition-colors"
                    >
                      <td className="py-4 px-5 font-black text-[#121110]">
                        <a
                          href={`#${variant.id}`}
                          className="hover:text-[#A85A32]"
                        >
                          {variant.number}. {variant.title}
                        </a>
                      </td>
                      <td className="py-4 px-5 text-[#45403B] font-medium">
                        {variant.bestFor}
                      </td>
                      <td className="py-4 px-5 font-mono text-[11px] text-[#66615B]">
                        {variant.specsLabel}
                      </td>
                      <td className="py-4 px-5">
                        <span className="px-2.5 py-1 rounded-full bg-[#F7F6F2] border border-[#EAE7E1] text-[10px] font-bold text-[#A85A32]">
                          {variant.performanceRating}
                        </span>
                      </td>
                      <td className="py-4 px-5 font-mono text-[11px] text-[#121110]">
                        {variant.turnaround}
                      </td>
                      <td className="py-4 px-5 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            handleOpenConsultation(variant.consultationTopic)
                          }
                          className="text-[10px] font-extrabold uppercase tracking-wider text-[#A85A32] hover:text-[#121110] cursor-pointer"
                        >
                          Book 3D &rarr;
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="py-16 bg-[#121110] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#C8A265] block">
              TURNKEY EXECUTION · ANNA NAGAR STUDIO, CHENNAI
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">
              {config.ctaTitle}
            </h2>
            <p className="text-sm text-[#DED6C9]/85 max-w-2xl mx-auto leading-relaxed">
              {config.ctaDesc}
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap pt-2">
              <button
                type="button"
                onClick={() =>
                  handleOpenConsultation(config.consultationDefault)
                }
                className="px-8 py-4 rounded-full bg-[#A85A32] hover:bg-[#C8A265] hover:text-[#121110] text-white text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer shadow-lg inline-flex items-center gap-2"
              >
                <span>Schedule Free Site Visit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/"
                className="px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold uppercase tracking-wider transition-all"
              >
                Back to Home Showcase
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectService={(serviceName) => {
          setIsSearchOpen(false);
          handleOpenConsultation(serviceName);
        }}
      />

      <ConsultationModal
        key={`${selectedService}-${isConsultationOpen}`}
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        initialService={selectedService}
      />
    </div>
  );
}

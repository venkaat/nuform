"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, Globe, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import Header from "@/components/Header";
import FourDServiceBlock from "@/components/FourDServiceBlock";
import CinematicHero from "@/components/CinematicHero";
import GallerySection from "@/components/GallerySection";
import SearchModal from "@/components/SearchModal";
import ConsultationModal from "@/components/ConsultationModal";

export default function Home() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>("");
  const [selectedDesigner, setSelectedDesigner] = useState<string>("");
  const [isNavRevealed, setIsNavRevealed] = useState(false);

  const handleOpenConsultation = (serviceOrDesigner?: string) => {
    if (serviceOrDesigner && serviceOrDesigner.includes("Designer")) {
      setSelectedDesigner(serviceOrDesigner);
      setSelectedService("");
    } else if (serviceOrDesigner) {
      setSelectedService(serviceOrDesigner);
      setSelectedDesigner("");
    } else {
      setSelectedService("");
      setSelectedDesigner("");
    }
    setIsConsultationOpen(true);
  };

  const handleSelectServiceFromSearch = (serviceName: string) => {
    setIsSearchOpen(false);
    handleOpenConsultation(serviceName);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#121110] font-sans antialiased selection:bg-[#C8A265]/30 selection:text-[#121110]">
      {/* Navigation - Positioned fixed over CinematicHero, slides down into place */}
      <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-1000 ease-out transform ${
        isNavRevealed ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
      }`}>
        <Header
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenConsultation={handleOpenConsultation}
        />
      </div>

      {/* Main Content */}
      <main className="flex-1">
        {/* 4D Rotating Architectural Block Showcase directly beneath the menu */}
        <FourDServiceBlock onOpenConsultation={handleOpenConsultation} />

        {/* Full-Bleed Cinematic Hero with 4 photorealistic architectural suites */}
        <CinematicHero
          onOpenConsultation={handleOpenConsultation}
          onHeroLoaded={() => {
            setTimeout(() => setIsNavRevealed(true), 300);
          }}
        />

        {/* Lightweight Executed Works Gallery showcasing curated real site photography */}
        <GallerySection onOpenConsultation={handleOpenConsultation} />
      </main>

      {/* Catchy Editorial Architectural Footer */}
      <footer
        id="contact"
        className="relative overflow-hidden bg-[#121110] text-[#EBE5DA] border-t border-[#2A2420]"
      >
        {/* Warm Atmospheric Brass & Terracotta Glows */}
        <div className="pointer-events-none absolute -top-40 left-1/4 w-[480px] h-[480px] rounded-full bg-[#A85A32]/15 blur-[130px]" />
        <div className="pointer-events-none absolute -bottom-32 right-1/5 w-[420px] h-[420px] rounded-full bg-[#C8A265]/10 blur-[130px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-10">
          {/* Top Catchy Hero CTA Banner */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-14 border-b border-white/10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-[#C8A265]/30 mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#C8A265]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C8A265]">
                  Chennai&apos;s Turnkey Interior &amp; Facade Studio
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#FAFAF8] tracking-tight leading-[1.08]">
                Your Space Deserves{" "}
                <span className="italic font-light text-[#C8A265]">
                  Architecture That Lasts.
                </span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#C9C1B6] leading-relaxed">
                From handleless modular kitchens and acoustic studios to bold ACP storefronts
                &mdash; walk through your custom 3D preview before we cut a single panel.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => handleOpenConsultation()}
                className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#A85A32] to-[#C87D4B] hover:from-[#C8A265] hover:to-[#A85A32] text-white px-7 py-4 rounded-full text-xs font-extrabold uppercase tracking-[0.18em] transition-all shadow-xl shadow-[#A85A32]/25 hover:scale-[1.02] cursor-pointer"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="tel:+919361915774"
                className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-[#FAFAF8] border border-white/15 hover:border-[#C8A265]/50 px-6 py-4 rounded-full text-xs font-bold uppercase tracking-[0.15em] transition-all"
              >
                <Phone className="w-3.5 h-3.5 text-[#C8A265]" />
                <span>+91 93619 15774</span>
              </a>
            </div>
          </div>

          {/* Main Structured Studio Links Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 py-14 border-b border-white/10">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <Link href="/" className="inline-block group">
                <img
                  src="/images/logo_light.png"
                  alt="Nüform - Interior Designs & Constructions"
                  className="h-24 sm:h-28 w-auto object-contain drop-shadow-lg transition-transform duration-300 group-hover:scale-105"
                />
              </Link>
              <p className="text-xs sm:text-sm leading-relaxed text-[#C9C1B6]/90 max-w-sm">
                End-to-end interior architecture, exterior facade engineering &amp; acoustic fit-outs in Chennai. Built to inspire beyond the surface.
              </p>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs">
                <span className="w-2 h-2 rounded-full bg-[#C8A265]" />
                <span className="text-[#C9C1B6]">Lead Architect:</span>
                <span className="font-semibold text-[#FAFAF8]">Ranjith Parameswaran</span>
              </div>
            </div>

            {/* Specializations Column */}
            <div className="lg:col-span-3">
              <h4 className="font-mono text-[10px] font-bold text-[#C8A265] uppercase tracking-[0.22em] mb-5">
                Architectural Disciplines
              </h4>
              <ul className="space-y-3 text-xs text-[#DED6C9]/85">
                {[
                  { href: "/modular-kitchen", label: "Modular Kitchens (6 Types)" },
                  { href: "/false-ceiling", label: "False Ceilings & Lighting" },
                  { href: "/aluminium-work", label: "Aluminium Work & Partitions" },
                  { href: "/toughened-glass", label: "Toughened Glass Systems" },
                  { href: "/soundproofing-studio", label: "Soundproofing & Studios" },
                  { href: "/acp-cladding", label: "ACP Cladding & Facades" },
                  { href: "/pvc-upvc-works", label: "PVC & uPVC Works" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-1.5 hover:text-[#C8A265] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#C8A265]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2">
              <h4 className="font-mono text-[10px] font-bold text-[#C8A265] uppercase tracking-[0.22em] mb-5">
                Explore Studio
              </h4>
              <ul className="space-y-3 text-xs text-[#DED6C9]/85">
                <li>
                  <Link href="/#four-d-showcase" className="hover:text-[#C8A265] transition-colors">
                    4D Spatial Showcase
                  </Link>
                </li>
                <li>
                  <Link href="/#gallery" className="hover:text-[#C8A265] transition-colors">
                    Executed Works Gallery
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleOpenConsultation("Free Consultation")}
                    className="hover:text-[#C8A265] transition-colors cursor-pointer text-left"
                  >
                    Free 45-Min Consultation
                  </button>
                </li>
              </ul>
            </div>

            {/* Experience Center Card */}
            <div className="lg:col-span-3">
              <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-5 space-y-4">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#C8A265] block mb-1">
                    Experience Studio
                  </span>
                  <h4 className="font-serif text-lg text-[#FAFAF8]">
                    Anna Nagar, Chennai
                  </h4>
                </div>

                <ul className="space-y-3 text-xs text-[#DED6C9]/90">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#C8A265] shrink-0 mt-0.5" />
                    <span>No.62, A-Block, 11th Street, 2nd Avenue, Anna Nagar, Chennai &ndash; 600102</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#C8A265] shrink-0" />
                    <a href="tel:+919361915774" className="hover:text-white transition-colors font-medium">
                      +91 93619 15774
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#C8A265] shrink-0" />
                    <a href="mailto:info@nuforminteriors.com" className="hover:text-white transition-colors truncate">
                      info@nuforminteriors.com
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#C8A265] shrink-0" />
                    <span className="text-[#C9C1B6]/80">Mon &ndash; Sat &middot; 10:00 AM &ndash; 7:30 PM</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Globe className="w-4 h-4 text-[#C8A265] shrink-0" />
                    <a
                      href="https://www.nuforminteriors.com"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      www.nuforminteriors.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Signature Architectural Wordmark & Legal Row */}
          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-[#DED6C9]/55 gap-4">
            <p>&copy; {new Date().getFullYear()} Nüform Interior Designs &amp; Constructions. Crafted in Chennai.</p>
            <div className="flex items-center gap-6 font-mono uppercase tracking-wider text-[10px]">
              <a href="#four-d-showcase" className="hover:text-[#C8A265] transition-colors">Top &uarr;</a>
              <a href="#gallery" className="hover:text-[#C8A265] transition-colors">Portfolio</a>
              <a href="#contact" className="hover:text-[#C8A265] transition-colors">Anna Nagar Studio</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals & Overlays */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectService={handleSelectServiceFromSearch}
      />

      <ConsultationModal
        key={`${selectedService}-${selectedDesigner}-${isConsultationOpen}`}
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        initialService={selectedService}
        initialDesigner={selectedDesigner}
      />
    </div>
  );
}

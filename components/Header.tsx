"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ChevronDown, Menu, X, MapPin, Sparkles, Building, Layers, Sliders } from "lucide-react";
import { CLIENT_SERVICES, ServiceItem } from "@/lib/servicesData";

export const INTERIOR_SERVICES = CLIENT_SERVICES;

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenConsultation: (serviceName?: string) => void;
}

export default function Header({
  onOpenSearch,
  onOpenConsultation,
}: HeaderProps) {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMegaTab, setActiveMegaTab] = useState<"interior" | "exterior" | "curtains">("interior");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const interiorServices = CLIENT_SERVICES.filter((s) => s.category === "interior");
  const exteriorServices = CLIENT_SERVICES.filter((s) => s.category === "exterior");
  const curtainServices = CLIENT_SERVICES.filter((s) => s.category === "curtains");

  return (
    <header
      className={`w-full transition-all duration-500 z-50 ${
        isScrolled
          ? "py-2.5 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
          : "py-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      }`}
    >
      <div
        className={`w-full transition-all duration-500 rounded-full px-4 sm:px-6 xl:px-8 flex items-center justify-between gap-2 xl:gap-4 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-2xl border border-[#EAE7E1] shadow-[0_15px_40px_rgba(0,0,0,0.08)] h-[72px] sm:h-[78px]"
            : "bg-white/92 backdrop-blur-xl border border-[#EAE7E1] shadow-[0_10px_35px_rgba(0,0,0,0.05)] h-[80px] sm:h-[88px]"
        }`}
      >
        {/* ── LEFT SPLIT MENU (DESKTOP) ── */}
        <nav className="hidden lg:flex lg:flex-initial xl:flex-1 items-center justify-start gap-0.5 xl:gap-1.5 text-[11px] font-extrabold tracking-wider xl:tracking-widest text-[#121110] whitespace-nowrap">
          <Link
            href="/#four-d-showcase"
            className="px-2.5 xl:px-3 py-2 rounded-full hover:bg-[#F7F6F2] hover:text-[#A85A32] transition-all uppercase"
          >
            4D VIEW
          </Link>

          <Link
            href="/modular-kitchen"
            className="px-2.5 xl:px-3 py-2 rounded-full hover:bg-[#F7F6F2] text-[#A85A32] hover:text-[#121110] transition-all uppercase"
          >
            KITCHENS
          </Link>

          <Link
            href="/#gallery"
            className="px-2.5 xl:px-3 py-2 rounded-full hover:bg-[#F7F6F2] hover:text-[#A85A32] transition-all uppercase"
          >
            GALLERY
          </Link>

          {/* SERVICES DROPDOWN */}
          <div
            className="relative group py-2"
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <button
              onClick={() => setIsServicesOpen(!isServicesOpen)}
              className="px-2.5 xl:px-3 py-2 rounded-full hover:bg-[#F7F6F2] hover:text-[#A85A32] transition-all uppercase flex items-center gap-1 cursor-pointer"
            >
              SERVICES
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isServicesOpen ? "rotate-180 text-[#A85A32]" : ""}`} />
            </button>

            {/* Mega Dropdown Menu */}
            {isServicesOpen && (
              <div className="fixed sm:absolute left-1/2 sm:left-0 sm:translate-x-0 -translate-x-1/2 top-full mt-2 w-[92vw] sm:w-[740px] max-w-4xl bg-white/98 backdrop-blur-3xl border border-[#EAE7E1] rounded-3xl shadow-2xl p-6 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                {/* Mega Header */}
                <div className="border-b border-[#EAE7E1] pb-3.5 mb-4 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveMegaTab("interior")}
                      className={`text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-lg transition-all cursor-pointer ${
                        activeMegaTab === "interior" ? "bg-[#121110] text-white shadow-sm" : "text-[#66615B] hover:text-[#121110]"
                      }`}
                    >
                      Interior (7)
                    </button>
                    <button
                      onClick={() => setActiveMegaTab("exterior")}
                      className={`text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-lg transition-all cursor-pointer ${
                        activeMegaTab === "exterior" ? "bg-[#121110] text-white shadow-sm" : "text-[#66615B] hover:text-[#121110]"
                      }`}
                    >
                      Exterior (4)
                    </button>
                    <button
                      onClick={() => setActiveMegaTab("curtains")}
                      className={`text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-lg transition-all cursor-pointer ${
                        activeMegaTab === "curtains" ? "bg-[#121110] text-white shadow-sm" : "text-[#66615B] hover:text-[#121110]"
                      }`}
                    >
                      Curtains & Blinds
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      setIsServicesOpen(false);
                      onOpenConsultation();
                    }}
                    className="text-[11px] font-bold text-[#A85A32] hover:underline cursor-pointer flex items-center gap-1"
                  >
                    Free 3D Design Session &rarr;
                  </button>
                </div>

                {/* Tab Content */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[360px] overflow-y-auto pr-1">
                  {CLIENT_SERVICES.filter((s) => s.category === activeMegaTab).map((service) => (
                    <Link
                      key={service.id}
                      href={service.pageHref}
                      onClick={() => setIsServicesOpen(false)}
                      className="text-left p-3.5 rounded-2xl bg-[#FAFAF8] hover:bg-white hover:shadow-md transition-all group/item border border-[#EAE7E1] hover:border-[#A85A32]/50 cursor-pointer flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-[9px] font-extrabold text-[#A85A32] uppercase tracking-wider block mb-1">
                          {service.tag}
                        </span>
                        <h4 className="font-bold text-[#121110] text-xs group-hover/item:text-[#A85A32] transition-colors leading-snug">
                          {service.title}
                        </h4>
                        <p className="text-[10px] text-[#66615B] font-normal leading-snug mt-1 line-clamp-2">
                          {service.shortDesc}
                        </p>
                      </div>
                      <span className="text-[9px] font-bold text-[#A85A32] mt-2 block">
                        Explore Service &rarr;
                      </span>
                    </Link>
                  ))}
                </div>

                {/* Dedicated Architectural Service Guides */}
                <div className="mt-4 pt-3.5 border-t border-[#EAE7E1]">
                  <span className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#66615B] block mb-2">
                    In-Depth Architectural Guides
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { href: "/modular-kitchen", label: "Modular Kitchen" },
                      { href: "/false-ceiling", label: "False Ceiling" },
                      { href: "/aluminium-work", label: "Aluminium Work" },
                      { href: "/toughened-glass", label: "Toughened Glass" },
                      { href: "/soundproofing-studio", label: "Soundproofing Studio" },
                      { href: "/acp-cladding", label: "ACP Cladding" },
                      { href: "/pvc-upvc-works", label: "PVC & uPVC Works" },
                    ].map((guide) => (
                      <Link
                        key={guide.href}
                        href={guide.href}
                        onClick={() => setIsServicesOpen(false)}
                        className="px-2.5 py-1 rounded-full bg-[#F7F6F2] hover:bg-[#121110] hover:text-white border border-[#EAE7E1] text-[10px] font-bold text-[#121110] transition-colors"
                      >
                        {guide.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* ── MOBILE LEFT: MENU TOGGLE ── */}
        <div className="lg:hidden flex-1 flex items-center justify-start">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-[#121110] hover:text-[#A85A32] hover:bg-[#F7F6F2] rounded-full transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* ── CENTER: PROMINENT LOGO ── */}
        <div className="shrink-0 flex items-center justify-center px-2 lg:px-3">
          <Link href="/" className="flex items-center justify-center group py-1">
            <img
              src="/images/logo.png"
              alt="Nüform - Architecture & Interiors"
              className={`w-auto object-contain transition-all duration-300 group-hover:scale-105 ${
                isScrolled
                  ? "h-10 sm:h-12 md:h-14"
                  : "h-11 sm:h-14 md:h-15 xl:h-16"
              }`}
            />
          </Link>
        </div>

        {/* ── RIGHT SPLIT MENU (DESKTOP) ── */}
        <div className="flex-1 lg:flex-initial xl:flex-1 flex items-center justify-end gap-1.5 xl:gap-2 whitespace-nowrap">
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 text-[11px] font-extrabold tracking-wider xl:tracking-widest text-[#121110]">
            <Link
              href="/false-ceiling"
              className="px-2.5 xl:px-3 py-2 rounded-full hover:bg-[#F7F6F2] hover:text-[#A85A32] transition-all uppercase"
            >
              CEILINGS
            </Link>

            <Link
              href="/acp-cladding"
              className="px-2.5 xl:px-3 py-2 rounded-full hover:bg-[#F7F6F2] hover:text-[#A85A32] transition-all uppercase"
            >
              FACADES
            </Link>

            <Link
              href="/#contact"
              className="px-2.5 xl:px-3 py-2 rounded-full hover:bg-[#F7F6F2] hover:text-[#A85A32] transition-all uppercase"
            >
              STUDIO
            </Link>
          </nav>

          {/* Search Button */}
          <button
            onClick={onOpenSearch}
            className="p-2.5 text-[#121110] hover:text-[#A85A32] hover:bg-[#F7F6F2] rounded-full transition-all cursor-pointer border border-[#EAE7E1] shadow-xs shrink-0"
            title="Search Services"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* CTA Button */}
          <button
            onClick={() => onOpenConsultation()}
            className="hidden sm:inline-flex bg-[#121110] hover:bg-[#A85A32] text-white font-extrabold text-[11px] px-4 xl:px-5 py-2.5 rounded-full transition-all shadow-md hover:shadow-lg cursor-pointer hover:scale-105 border border-[#121110] uppercase tracking-wider shrink-0"
          >
            Free Consultation
          </button>
        </div>
      </div>

      {/* ── MOBILE MENU DROPDOWN ── */}
      {isMobileMenuOpen && (
        <div className="lg:hidden mt-2 bg-white/98 backdrop-blur-2xl border border-[#EAE7E1] rounded-3xl p-6 space-y-4 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-3 font-bold text-xs tracking-widest uppercase text-[#121110]">
            <Link href="/#four-d-showcase" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A85A32] transition-colors py-1.5">4D SHOWCASE</Link>
            <Link href="/modular-kitchen" onClick={() => setIsMobileMenuOpen(false)} className="text-[#A85A32] hover:text-[#121110] transition-colors py-1.5">MODULAR KITCHENS (6 TYPES)</Link>
            <Link href="/false-ceiling" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A85A32] transition-colors py-1">FALSE CEILING</Link>
            <Link href="/aluminium-work" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A85A32] transition-colors py-1">ALUMINIUM WORK</Link>
            <Link href="/toughened-glass" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A85A32] transition-colors py-1">TOUGHENED GLASS</Link>
            <Link href="/soundproofing-studio" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A85A32] transition-colors py-1">SOUNDPROOFING STUDIO</Link>
            <Link href="/acp-cladding" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A85A32] transition-colors py-1">ACP CLADDING</Link>
            <Link href="/pvc-upvc-works" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A85A32] transition-colors py-1">PVC &amp; uPVC WORKS</Link>
            <Link href="/#gallery" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A85A32] transition-colors py-1.5">PORTFOLIO GALLERY</Link>
            <Link href="/#contact" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A85A32] transition-colors py-1.5">STUDIO</Link>
          </nav>
          <div className="pt-4 border-t border-[#EAE7E1]">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full bg-[#121110] hover:bg-[#A85A32] text-white py-3.5 rounded-full font-bold text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer"
            >
              Free Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

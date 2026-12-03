"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import FourDServiceBlock from "@/components/FourDServiceBlock";
import CinematicHero from "@/components/CinematicHero";
import TransformationSplitSlider from "@/components/TransformationSplitSlider";
import ArchitecturalShowcase from "@/components/ArchitecturalShowcase";
import CuratedPortfolio from "@/components/CuratedPortfolio";
import ServicesSection from "@/components/ServicesSection";
import SearchModal from "@/components/SearchModal";
import ConsultationModal from "@/components/ConsultationModal";
import { CheckCircle2 } from "lucide-react";

export default function Home() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>("");
  const [selectedDesigner, setSelectedDesigner] = useState<string>("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isNavRevealed, setIsNavRevealed] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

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
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#121110] text-white px-5 py-3.5 rounded-xl shadow-2xl border border-[#EAE7E1] animate-in fade-in slide-in-from-bottom-4 duration-300">
          <CheckCircle2 className="w-5 h-5 text-[#C8A265] shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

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

        {/* Interactive Before & After Transformation Slider (Left Unfurnished vs Right Furnished) */}
        <TransformationSplitSlider
          onOpenConsultation={handleOpenConsultation}
        />

        {/* Joinery & Architectural Standards Showcase (CNC precision, Ranjith Parameswaran, Smart Theatres) */}
        <ArchitecturalShowcase
          onOpenConsultation={handleOpenConsultation}
        />

        {/* Curated Architectural Lookbook & Signature Residences in Chennai */}
        <CuratedPortfolio
          onSelectProject={(projName) => {
            handleOpenConsultation(projName);
          }}
          onShowToast={showToast}
        />

        {/* 4-Step Architectural Ritual & 9 Detailed Disciplines */}
        <ServicesSection
          onSelectService={(serviceName) => handleOpenConsultation(serviceName)}
        />
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-[#181513] text-[#EBE5DA]/85 py-16 border-t border-[#2D2723]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#2D2723]">
            <div>
              <a href="#" className="inline-block mb-4">
                <img
                  src="/images/logo_light.png"
                  alt="Nüform - Interior Designs & Constructions"
                  className="h-28 sm:h-36 md:h-44 w-auto object-contain drop-shadow-lg"
                />
              </a>
              <p className="text-xs leading-relaxed text-[#DED6C9]/80">
                End-to-end interior architecture, exterior facade engineering & custom blinds in Chennai. Built to inspire beyond the surface.
              </p>
              <div className="mt-4 text-xs font-semibold text-[#C8A265]">
                Lead Architect: Ranjith Parameswaran
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">
                Specializations
              </h4>
              <ul className="space-y-2.5 text-xs text-[#DED6C9]/85">
                <li><a href="#services" className="hover:text-[#C8A265] transition-colors">Modular Kitchens & TV Panelling</a></li>
                <li><a href="#services" className="hover:text-[#C8A265] transition-colors">Toughened Glass & Aluminium</a></li>
                <li><a href="#services" className="hover:text-[#C8A265] transition-colors">ACP Cladding & Facades</a></li>
                <li><a href="#services" className="hover:text-[#C8A265] transition-colors">Motorized Blinds & Drapery</a></li>
                <li><a href="#services" className="hover:text-[#C8A265] transition-colors">Home Theatres & False Ceilings</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">
                Contact & Studio
              </h4>
              <ul className="space-y-3 text-xs text-[#EBE5DA]/90">
                <li className="flex items-start gap-2">
                  <span className="text-[#C8A265] font-bold">📍</span>
                  <span>No.62, A-Block, 11th Street, 2nd Avenue, Anna Nagar, Chennai - 600102.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#C8A265] font-bold">📞</span>
                  <a href="tel:+919361915774" className="hover:text-white transition-colors">+91 93619 15774</a>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#C8A265] font-bold">✉️</span>
                  <a href="mailto:info@nuforminteriors.com" className="hover:text-white transition-colors">info@nuforminteriors.com</a>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#C8A265] font-bold">🌐</span>
                  <a href="https://www.nuforminteriors.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">www.nuforminteriors.com</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">
                Design Consultation
              </h4>
              <p className="text-xs leading-relaxed text-[#DED6C9]/80 mb-4">
                Book a free 45-minute 3D design consultation with our interior architects and facade engineers.
              </p>
              <button
                onClick={() => handleOpenConsultation()}
                className="w-full bg-gradient-to-r from-[#A85A32] to-[#8F4824] text-white py-3.5 text-xs font-bold uppercase tracking-widest hover:from-[#BD6B3D] hover:to-[#A85A32] transition-all rounded-xl shadow-lg shadow-black/40 cursor-pointer border border-[#C8A265]/30"
              >
                BOOK FREE CONSULTATION
              </button>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-[#DED6C9]/50 gap-4">
            <p>&copy; {new Date().getFullYear()} Nüform Interior Designs & Constructions. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#C8A265] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#C8A265] transition-colors">Terms of Service</a>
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

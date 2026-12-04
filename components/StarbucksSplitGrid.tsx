"use client";

import React from "react";
import { Sparkles, ArrowRight, ShieldCheck, CheckCircle2, Award } from "lucide-react";

interface StarbucksSplitGridProps {
  onOpenConsultation: (serviceOrDesigner?: string) => void;
}

export default function StarbucksSplitGrid({ onOpenConsultation }: StarbucksSplitGridProps) {
  return (
    <section id="projects" className="w-full space-y-12 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* SECTION HEADER */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-[10px] font-extrabold tracking-[0.25em] text-[#D4AF37] uppercase block mb-2">
          THE SPATIAL PORTFOLIO
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#102820] font-sans uppercase">
          Curated Architectural Living
        </h2>
        <p className="mt-3 text-sm text-[#183B30] leading-relaxed">
          Each residence is treated as an organic sculptureâ€”harmonizing natural lighting, tactile teak woodwork, and bespoke ergonomics.
        </p>
        <div className="w-16 h-1 bg-gradient-to-r from-[#102820] via-[#D4AF37] to-[#2D5E4D] mx-auto mt-4 rounded-full" />
      </div>

      {/* ROW 1: FORM. FUNCTION. LUXURY. */}
      <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-3xl shadow-xl border border-[#102820]/10 bg-white">
        {/* Left: Image (7 cols) */}
        <div className="lg:col-span-7 relative min-h-[350px] lg:min-h-[480px] w-full bg-neutral-900 overflow-hidden group">
          <img
            src="/images/hero_living_room.webp"
            alt="Luxury Living Room Interior"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute top-4 left-4 z-10 bg-[#0A1C16]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#D4AF37]/30 text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider">
            01 / RESIDENTIAL SANCTUARY
          </div>
        </div>

        {/* Right: Text Block (5 cols) */}
        <div className="lg:col-span-5 bg-[#EAF2EC] text-[#102820] flex flex-col justify-center p-8 sm:p-12 lg:p-14">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#102820]" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#2D5E4D]">
              BESPOKE LIVING
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight font-sans text-[#102820] leading-tight mb-4">
            Form. Function. Pure Serenity.
          </h3>

          <p className="text-sm text-[#183B30] leading-relaxed mb-6 font-medium">
            Turnkey architectural transformations that marry airy open layouts with handcrafted joinery, custom seating, and concealed storage.
          </p>

          <div className="space-y-2 mb-8 text-xs text-[#102820] font-semibold">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#2D5E4D]" />
              <span>Full 3D Spatial Walkthrough Before Execution</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#2D5E4D]" />
              <span>Premium Solid Teak & Marine Plywood Integrity</span>
            </div>
          </div>

          <div>
            <button
              onClick={() => onOpenConsultation("Living Room Interiors")}
              className="bg-[#102820] hover:bg-[#0A1C16] text-white font-extrabold text-xs px-8 py-3.5 rounded-full transition-all transform hover:scale-105 shadow-md flex items-center gap-2 cursor-pointer uppercase tracking-wider"
            >
              <span>Explore Living Spaces</span>
              <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
            </button>
          </div>
        </div>
      </div>

      {/* ROW 2: MEET RANJITH PARAMESWARAN (LEAD DESIGNER) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-3xl shadow-xl border border-[#102820]/10 bg-white">
        {/* Left: Text Block (5 cols) */}
        <div className="lg:col-span-5 bg-[#D2E3D8] text-[#102820] flex flex-col justify-center p-8 sm:p-12 lg:p-14 order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 bg-[#102820] text-[#D4AF37] text-[10px] font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-4 self-start shadow-xs">
            <Award className="w-3.5 h-3.5" />
            <span>LEAD ARCHITECT Â· RANJITH PARAMESWARAN</span>
          </div>

          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight font-sans text-[#102820] leading-tight mb-4">
            Free 3D Architectural Preview.
          </h3>

          <p className="text-sm text-[#183B30] leading-relaxed mb-6 font-medium">
            â€œTrue luxury in design isnâ€™t about excess; itâ€™s about finding the perfect harmony of light, proportion, and honest materials tailored to your family.â€
          </p>

          <div className="border-l-2 border-[#102820]/30 pl-4 py-1 mb-8 text-xs text-[#102820]/80 italic">
            Over 150+ bespoke luxury homes, penthouses & boutique commercial suites designed across Tamil Nadu.
          </div>

          <div>
            <button
              onClick={() => onOpenConsultation("Ranjith - Lead Designer")}
              className="border-2 border-[#102820] text-[#102820] hover:bg-[#102820] hover:text-white font-extrabold text-xs px-8 py-3.5 rounded-full transition-all transform hover:scale-105 shadow-xs flex items-center gap-2 cursor-pointer uppercase tracking-wider"
            >
              <span>Schedule With Ranjith</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right: Image (7 cols) */}
        <div className="lg:col-span-7 relative min-h-[350px] lg:min-h-[480px] w-full bg-neutral-900 order-1 lg:order-2 overflow-hidden group">
          <img
            src="/images/ranjith_lead_designer.webp"
            alt="Ranjith Lead Designer"
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute top-4 right-4 z-10 bg-[#0A1C16]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#D4AF37]/30 text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider">
            02 / EXPERT ARCHITECT
          </div>
        </div>
      </div>

      {/* ROW 3: SMART LIVING & ACOUSTIC THEATRES */}
      <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-3xl shadow-xl border border-[#D4AF37]/25 bg-[#0A1C16]">
        {/* Left: Image (7 cols) */}
        <div className="lg:col-span-7 relative min-h-[350px] lg:min-h-[480px] w-full bg-neutral-900 overflow-hidden group">
          <img
            src="/images/smart_home.webp"
            alt="Smart Home Automation and Mini Theatre"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute top-4 left-4 z-10 bg-[#0A1C16]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#D4AF37]/30 text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider">
            03 / CINEMATIC & AUTOMATION
          </div>
        </div>

        {/* Right: Text Block (5 cols) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#102820] to-[#0A1C16] text-white flex flex-col justify-center p-8 sm:p-12 lg:p-14">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#D4AF37]">
              SMART HOMES & ACOUSTICS
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight font-sans text-white leading-tight mb-4">
            Smart Theatres & Ambient Light.
          </h3>

          <p className="text-sm text-[#EAF2EC]/85 leading-relaxed mb-6 font-normal">
            Calibrated acoustic wall louvers, motorized shades, recessed magnetic track lighting, and 4K cinema projection designed for unforgettable evenings.
          </p>

          <div className="space-y-2 mb-8 text-xs text-[#D2E3D8] font-medium">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
              <span>Dolby Atmos Acoustic Insulation & Wall Drapes</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
              <span>Smart Phone & Voice-Controlled Scene Automation</span>
            </div>
          </div>

          <div>
            <button
              onClick={() => onOpenConsultation("Home Theatre Design & Setup")}
              className="bg-[#D4AF37] hover:bg-[#E5BE4A] text-[#0A1C16] font-black text-xs px-8 py-3.5 rounded-full transition-all transform hover:scale-105 shadow-lg shadow-[#D4AF37]/20 flex items-center gap-2 cursor-pointer uppercase tracking-wider"
            >
              <span>Explore Smart Theatres</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

    </section>
  );
}


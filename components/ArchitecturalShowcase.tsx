"use client";

import React from "react";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Award,
  Layers,
  Hammer,
  Cpu,
  Tv,
  MapPin
} from "lucide-react";

interface ArchitecturalShowcaseProps {
  onOpenConsultation: (serviceOrDesigner?: string) => void;
}

export default function ArchitecturalShowcase({ onOpenConsultation }: ArchitecturalShowcaseProps) {
  return (
    <section id="craft" className="w-full space-y-16 py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* SECTION HEADER */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-[10px] font-extrabold tracking-[0.25em] text-[#A85A32] uppercase block mb-2">
          JOINERY & ARCHITECTURAL STANDARDS
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#121110] font-sans uppercase">
          Crafted to Outlast Generations
        </h2>
        <p className="mt-3 text-sm text-[#66615B] leading-relaxed font-medium">
          From German CNC joinery to authentic solid teak carvings, every Nuform interior is an uncompromising union of engineering rigor and artisanal beauty.
        </p>
        <div className="w-16 h-1 bg-gradient-to-r from-[#121110] via-[#C8A265] to-[#A85A32] mx-auto mt-4 rounded-full" />
      </div>

      {/* BLOCK 1: IN-HOUSE PRECISION JOINERY */}
      <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-3xl shadow-sm border border-[#EAE7E1] bg-white">
        {/* Left: Image (7 cols) */}
        <div className="lg:col-span-7 relative min-h-[380px] lg:min-h-[500px] w-full bg-neutral-900 overflow-hidden group">
          <img
            src="/images/luxury_living_suite.webp"
            alt="Nuform Bespoke Joinery and Living Architecture"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#EAE7E1] text-[10px] font-bold text-[#121110] uppercase tracking-wider shadow-sm">
            01 / GERMAN CNC FACTORY JOINERY
          </div>
        </div>

        {/* Right: Text Block (5 cols) */}
        <div className="lg:col-span-5 bg-[#FAFAF8] text-[#121110] flex flex-col justify-center p-8 sm:p-12 lg:p-14">
          <div className="flex items-center gap-2 mb-3">
            <Hammer className="w-3.5 h-3.5 text-[#A85A32]" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#A85A32]">
              ZERO ON-SITE DUST
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight font-sans text-[#121110] leading-tight mb-4">
            Factory-Engineered Flawlessness.
          </h3>

          <p className="text-sm text-[#66615B] leading-relaxed mb-6 font-medium">
            All cabinetry, fluted wall louvers, and island joinery are pre-engineered on German automated CNC machinery with 0.1mm micro-precisionâ€”ensuring zero dust in your residence and rapid 45-day handover.
          </p>

          <div className="space-y-2 mb-8 text-xs text-[#121110] font-semibold">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#A85A32]" />
              <span>IS:710 Marine-Grade 100% Waterproof Plywood</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#A85A32]" />
              <span>Concealed German Blum Soft-Close Systems</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#A85A32]" />
              <span>Seamless Italian Calacatta Edge-Banding</span>
            </div>
          </div>

          <div>
            <button
              onClick={() => onOpenConsultation("Factory Joinery Standards")}
              className="bg-[#121110] hover:bg-[#A85A32] text-white font-extrabold text-xs px-8 py-3.5 rounded-full transition-all transform hover:scale-105 shadow-md flex items-center gap-2 cursor-pointer uppercase tracking-wider"
            >
              <span>Explore Joinery Standards</span>
              <ArrowRight className="w-4 h-4 text-[#C8A265]" />
            </button>
          </div>
        </div>
      </div>

      {/* BLOCK 2: MEET RANJITH PARAMESWARAN (LEAD ARCHITECT) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-3xl shadow-sm border border-[#EAE7E1] bg-white">
        {/* Left: Text Block (5 cols) */}
        <div className="lg:col-span-5 bg-[#F5F4EE] text-[#121110] flex flex-col justify-center p-8 sm:p-12 lg:p-14 order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 bg-white text-[#A85A32] text-[10px] font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-4 self-start border border-[#EAE7E1] shadow-xs">
            <Award className="w-3.5 h-3.5" />
            <span>LEAD ARCHITECT Â· RANJITH PARAMESWARAN</span>
          </div>

          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight font-sans text-[#121110] leading-tight mb-4">
            Bespoke Architectural Vision.
          </h3>

          <p className="text-sm text-[#66615B] leading-relaxed mb-6 font-medium">
            â€œTrue architectural interior design isnâ€™t about surface decoration; it is the art of sculpting natural light, tactile textures, and ergonomic balance to enrich the rhythm of daily family life.â€
          </p>

          <div className="border-l-2 border-[#A85A32] pl-4 py-1 mb-8 text-xs text-[#121110] space-y-1">
            <div className="font-bold">Anna Nagar Studio & Experience Center:</div>
            <div className="text-[11px] text-[#66615B]">No.62, A-Block, 11th Street, 2nd Avenue, Chennai - 600102</div>
          </div>

          <div>
            <button
              onClick={() => onOpenConsultation("Ranjith - Lead Architect")}
              className="border-2 border-[#121110] text-[#121110] hover:bg-[#121110] hover:text-white font-extrabold text-xs px-8 py-3.5 rounded-full transition-all transform hover:scale-105 shadow-xs flex items-center gap-2 cursor-pointer uppercase tracking-wider"
            >
              <span>Schedule Studio Session With Ranjith</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right: Image (7 cols) */}
        <div className="lg:col-span-7 relative min-h-[380px] lg:min-h-[500px] w-full bg-neutral-900 order-1 lg:order-2 overflow-hidden group">
          <img
            src="/images/ranjith_lead_designer.webp"
            alt="Ranjith Parameswaran Lead Architect Nuform"
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute top-4 right-4 z-10 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#EAE7E1] text-[10px] font-bold text-[#121110] uppercase tracking-wider shadow-sm">
            02 / EXPERT ARCHITECT
          </div>
        </div>
      </div>

      {/* BLOCK 3: SMART THEATRES & ACOUSTIC CINEMAS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-3xl shadow-sm border border-[#EAE7E1] bg-white">
        {/* Left: Image (7 cols) */}
        <div className="lg:col-span-7 relative min-h-[380px] lg:min-h-[500px] w-full bg-neutral-900 overflow-hidden group">
          <img
            src="/images/luxury_home_theatre.webp"
            alt="Luxury Acoustic Private Cinema and Smart Automation"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#EAE7E1] text-[10px] font-bold text-[#121110] uppercase tracking-wider shadow-sm">
            03 / ACOUSTIC CINEMA & AUTOMATION
          </div>
        </div>

        {/* Right: Text Block (5 cols) */}
        <div className="lg:col-span-5 bg-[#121110] text-white flex flex-col justify-center p-8 sm:p-12 lg:p-14">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C8A265]" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#C8A265]">
              SMART HOMES & ACOUSTICS
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight font-sans text-white leading-tight mb-4">
            Private Theatres & Smart Scene Lighting.
          </h3>

          <p className="text-sm text-[#EBE5DA]/85 leading-relaxed mb-6 font-normal">
            Calibrated acoustic wall louvers, fiber-optic starlight ceiling, motorized top-grain leather recliners, and 4K cinema projection designed for unforgettable evenings.
          </p>

          <div className="space-y-2 mb-8 text-xs text-[#DED6C9] font-medium">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#C8A265]" />
              <span>Dolby Atmos Acoustic Insulation & Wall Drapes</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#C8A265]" />
              <span>Smart Phone & Voice-Controlled Scene Automation</span>
            </div>
          </div>

          <div>
            <button
              onClick={() => onOpenConsultation("Home Theatre Design & Setup")}
              className="bg-[#C8A265] hover:bg-[#D8B478] text-[#121110] font-black text-xs px-8 py-3.5 rounded-full transition-all transform hover:scale-105 shadow-lg shadow-[#C8A265]/20 flex items-center gap-2 cursor-pointer uppercase tracking-wider"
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

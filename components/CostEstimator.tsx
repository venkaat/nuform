"use client";

import React, { useState } from "react";
import {
  Calculator,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Building,
  Layers,
  Palette,
  Sliders,
  DollarSign
} from "lucide-react";

interface CostEstimatorProps {
  onOpenConsultation: (serviceOrConfig?: string) => void;
}

interface SpaceOption {
  id: string;
  name: string;
  sqft: string;
  icon: string;
  basePrice: number; // in INR
}

interface StyleOption {
  id: string;
  name: string;
  desc: string;
  multiplier: number;
}

interface GradeOption {
  id: string;
  name: string;
  badge: string;
  specs: string[];
  multiplier: number;
}

const SPACE_OPTIONS: SpaceOption[] = [
  {
    id: "2bhk",
    name: "2 BHK Luxury Home",
    sqft: "900 - 1,200 sq.ft",
    icon: "🏢",
    basePrice: 450000,
  },
  {
    id: "3bhk",
    name: "3 BHK Residence",
    sqft: "1,400 - 2,000 sq.ft",
    icon: "🏛️",
    basePrice: 750000,
  },
  {
    id: "4bhk",
    name: "4 BHK / Villa Suite",
    sqft: "2,400 - 4,500 sq.ft",
    icon: "🏰",
    basePrice: 1250000,
  },
  {
    id: "theatre",
    name: "Acoustic Cinema & Lounge",
    sqft: "400 - 900 sq.ft",
    icon: "🎬",
    basePrice: 550000,
  },
];

const STYLE_OPTIONS: StyleOption[] = [
  {
    id: "japandi",
    name: "Japandi & Warm Teak",
    desc: "Organic timber, fluted slats, neutral linen, calming zen minimalism",
    multiplier: 1.0,
  },
  {
    id: "italian",
    name: "Italian Monolith & Marble",
    desc: "Sintered Calacatta stone, handleless cabinets, recessed brass accents",
    multiplier: 1.15,
  },
  {
    id: "royal",
    name: "Neo-Classical Contemporary",
    desc: "Wall mouldings, brushed champagne gold trims, plush velvet sanctuaries",
    multiplier: 1.25,
  },
];

const GRADE_OPTIONS: GradeOption[] = [
  {
    id: "signature",
    name: "Signature Architectural",
    badge: "Most Popular in Chennai",
    specs: [
      "BWP 710 Marine Grade Plywood",
      "German Blum Soft-Close Hinges",
      "Seamless Quartz Countertops",
      "10-Year Factory Warranty",
      "45-Day Turnkey Delivery",
    ],
    multiplier: 1.0,
  },
  {
    id: "couture",
    name: "Haute Couture Bespoke",
    badge: "Ultra-Luxury Specification",
    specs: [
      "FSC Solid Teak & Italian Sintered Slabs",
      "Blum Servo-Drive Electric Lift Systems",
      "Automated Dimmable Cove Scene Lighting",
      "Acoustic Wall Louvers & Sound Isolation",
      "10-Year Warranty + Lifetime Service Support",
    ],
    multiplier: 1.35,
  },
];

export default function CostEstimator({ onOpenConsultation }: CostEstimatorProps) {
  const [selectedSpace, setSelectedSpace] = useState<string>("3bhk");
  const [selectedStyle, setSelectedStyle] = useState<string>("japandi");
  const [selectedGrade, setSelectedGrade] = useState<string>("signature");

  const spaceObj = SPACE_OPTIONS.find((s) => s.id === selectedSpace) || SPACE_OPTIONS[1];
  const styleObj = STYLE_OPTIONS.find((s) => s.id === selectedStyle) || STYLE_OPTIONS[0];
  const gradeObj = GRADE_OPTIONS.find((g) => g.id === selectedGrade) || GRADE_OPTIONS[0];

  const calculatedEstimate = Math.round(
    spaceObj.basePrice * styleObj.multiplier * gradeObj.multiplier
  );

  const formatINR = (val: number) => {
    return "₹" + val.toLocaleString("en-IN");
  };

  const handleBookEstimate = () => {
    const configStr = `Estimate: ${spaceObj.name} (${styleObj.name}, ${gradeObj.name}) ~ ${formatINR(calculatedEstimate)}`;
    onOpenConsultation(configStr);
  };

  return (
    <section id="estimator" className="py-24 bg-white text-[#121110] relative overflow-hidden border-t border-[#EAE7E1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#FAFAF8] text-[#A85A32] text-[10px] font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3 border border-[#EAE7E1] shadow-xs">
            <Calculator className="w-3.5 h-3.5" />
            <span>TRANSPARENT ARCHITECTURAL PRICING</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#121110] font-sans">
            Interactive Project Estimator
          </h2>
          <p className="text-sm text-[#66615B] mt-3 leading-relaxed font-medium">
            Calculate realistic turnkey interior investment ranges for your Chennai home in seconds. Zero hidden costs, backed by our 10-year warranty.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-[#121110] via-[#C8A265] to-[#A85A32] mx-auto mt-4 rounded-full" />
        </div>

        {/* ESTIMATOR GRID (INPUTS + LIVE CALCULATION CARD) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT 7 COLS: SELECTION OPTIONS */}
          <div className="lg:col-span-7 space-y-8 bg-[#FAFAF8] p-6 sm:p-8 rounded-3xl border border-[#EAE7E1] shadow-sm">
            
            {/* STEP 1: SPACE TYPE */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-extrabold text-[#121110] uppercase tracking-wider flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#121110] text-white text-[10px] flex items-center justify-center font-mono">1</span>
                  Select Property Type
                </span>
                <span className="text-[11px] text-[#A85A32] font-semibold">{spaceObj.sqft}</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {SPACE_OPTIONS.map((space) => {
                  const isSelected = selectedSpace === space.id;
                  return (
                    <button
                      key={space.id}
                      onClick={() => setSelectedSpace(space.id)}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? "bg-[#121110] border-[#121110] text-white shadow-md scale-102 ring-1 ring-[#121110]"
                          : "bg-white border-[#EAE7E1] text-[#121110] hover:border-[#121110]/30 shadow-xs"
                      }`}
                    >
                      <span className="text-2xl mb-2 block">{space.icon}</span>
                      <div>
                        <h4 className="font-bold text-xs uppercase leading-tight">{space.name}</h4>
                        <span className={`text-[10px] block mt-1 ${isSelected ? "text-[#DED6C9]" : "text-[#66615B]"}`}>
                          {space.sqft}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 2: ARCHITECTURAL STYLE */}
            <div>
              <span className="text-xs font-extrabold text-[#121110] uppercase tracking-wider flex items-center gap-2 mb-3">
                <span className="w-5 h-5 rounded-full bg-[#121110] text-white text-[10px] flex items-center justify-center font-mono">2</span>
                Choose Design Aesthetics
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {STYLE_OPTIONS.map((style) => {
                  const isSelected = selectedStyle === style.id;
                  return (
                    <button
                      key={style.id}
                      onClick={() => setSelectedStyle(style.id)}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#121110] border-[#121110] text-white shadow-md ring-1 ring-[#121110]"
                          : "bg-white border-[#EAE7E1] text-[#121110] hover:border-[#121110]/30 shadow-xs"
                      }`}
                    >
                      <h4 className="font-bold text-xs uppercase mb-1">{style.name}</h4>
                      <p className={`text-[10px] leading-snug ${isSelected ? "text-[#DED6C9]" : "text-[#66615B]"}`}>
                        {style.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 3: MATERIAL SPECIFICATION GRADE */}
            <div>
              <span className="text-xs font-extrabold text-[#121110] uppercase tracking-wider flex items-center gap-2 mb-3">
                <span className="w-5 h-5 rounded-full bg-[#121110] text-white text-[10px] flex items-center justify-center font-mono">3</span>
                Select Material & Hardware Grade
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {GRADE_OPTIONS.map((grade) => {
                  const isSelected = selectedGrade === grade.id;
                  return (
                    <button
                      key={grade.id}
                      onClick={() => setSelectedGrade(grade.id)}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? "bg-[#121110] border-[#121110] text-white shadow-md ring-1 ring-[#121110]"
                          : "bg-white border-[#EAE7E1] text-[#121110] hover:border-[#121110]/30 shadow-xs"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-xs uppercase">{grade.name}</h4>
                          <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full ${
                            isSelected ? "bg-[#C8A265] text-[#121110]" : "bg-[#F0EEE9] text-[#121110]"
                          }`}>
                            {grade.badge}
                          </span>
                        </div>
                        <ul className="space-y-1.5 mt-2">
                          {grade.specs.map((sp, i) => (
                            <li key={i} className={`text-[10px] flex items-center gap-1.5 ${
                              isSelected ? "text-[#DED6C9]" : "text-[#66615B]"
                            }`}>
                              <CheckCircle2 className={`w-3 h-3 shrink-0 ${isSelected ? "text-[#C8A265]" : "text-[#A85A32]"}`} />
                              <span>{sp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* RIGHT 5 COLS: LIVE CALCULATION SUMMARY CARD */}
          <div className="lg:col-span-5 bg-[#121110] text-white p-7 sm:p-9 rounded-3xl border border-[#2D2723] shadow-2xl relative overflow-hidden flex flex-col justify-between">
            {/* Background Glow */}
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-[#C8A265]/15 rounded-full blur-2xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#2D2723] mb-6">
                <div>
                  <span className="text-[10px] font-bold text-[#C8A265] uppercase tracking-widest block">
                    PROJECT ESTIMATE SUMMARY
                  </span>
                  <h3 className="text-xl font-black uppercase text-white mt-0.5">
                    {spaceObj.name}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-[#DED6C9]/70 block">Estimated Range</span>
                  <span className="text-[11px] font-mono text-[#C8A265] font-bold">± 5% Accuracy</span>
                </div>
              </div>

              {/* Price Display */}
              <div className="mb-6 bg-[#1A1918] p-5 rounded-2xl border border-[#C8A265]/20">
                <span className="text-[10px] font-semibold text-[#DED6C9]/80 uppercase tracking-wider block mb-1">
                  Turnkey Investment Estimate
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-black font-mono text-white tracking-tight">
                    {formatINR(calculatedEstimate)}
                  </span>
                  <span className="text-xs text-[#DED6C9]/70 font-sans">*approx.</span>
                </div>
                <span className="text-[10px] text-[#C8A265] mt-1 block">
                  Includes full design, 3D visualization, materials, hardware, delivery & installation.
                </span>
              </div>

              {/* Breakdown List */}
              <div className="space-y-3 mb-8 text-xs">
                <div className="flex items-center justify-between py-1 border-b border-[#2D2723]/60">
                  <span className="text-[#DED6C9]/80">Floor Space Scope</span>
                  <span className="font-semibold text-white font-mono">{spaceObj.sqft}</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-[#2D2723]/60">
                  <span className="text-[#DED6C9]/80">Design Aesthetics</span>
                  <span className="font-semibold text-[#C8A265]">{styleObj.name}</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-[#2D2723]/60">
                  <span className="text-[#DED6C9]/80">Hardware Grade</span>
                  <span className="font-semibold text-white">{gradeObj.name}</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-[#2D2723]/60">
                  <span className="text-[#DED6C9]/80">Warranty Period</span>
                  <span className="font-semibold text-[#C8A265]">10 Years (Factory Backed)</span>
                </div>
              </div>
            </div>

            {/* Lock In CTA Button */}
            <div>
              <button
                onClick={handleBookEstimate}
                className="w-full bg-gradient-to-r from-[#A85A32] to-[#8C4623] hover:from-[#BA693C] hover:to-[#A85A32] text-white py-4 rounded-2xl font-extrabold text-xs uppercase tracking-widest transition-all duration-300 shadow-xl shadow-black/40 hover:scale-102 flex items-center justify-center gap-2 cursor-pointer border border-[#C8A265]/35"
              >
                <span>Lock In Estimate & Get 3D Walkthrough</span>
                <ArrowRight className="w-4 h-4 text-[#C8A265]" />
              </button>
              <p className="text-[10px] text-[#DED6C9]/60 text-center mt-3">
                📍 Anna Nagar Experience Studio or On-Site Measurement
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

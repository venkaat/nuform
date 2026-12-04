"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Sparkles,
  ArrowRight,
  MoveHorizontal,
  Layers,
  CheckCircle2,
  Clock,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Maximize2
} from "lucide-react";

interface TransformationSplitSliderProps {
  onOpenConsultation: (serviceOrTopic?: string) => void;
}

interface TransformationPair {
  id: string;
  title: string;
  location: string;
  roomType: string;
  beforeImg: string;
  afterImg: string;
  beforeTag: string;
  afterTag: string;
  beforeSpecs: string[];
  afterSpecs: string[];
  turnaround: string;
}

const TRANSFORMATION_PAIRS: TransformationPair[] = [
  {
    id: "living-suite",
    title: "Double-Height Penthouse Living Sanctuary",
    location: "Boat Club Road, Chennai",
    roomType: "Living Room Architecture",
    beforeImg: "/images/raw_unfurnished_living.webp",
    afterImg: "/images/luxury_living_suite.webp",
    beforeTag: "BEFORE Â· RAW BARE CONCRETE SHELL",
    afterTag: "AFTER Â· 100% HANDCRAFTED BESPOKE SANCTUARY",
    beforeSpecs: [
      "Bare concrete structure & screed floor",
      "Exposed electrical conduits & bare wiring",
      "Zero acoustic dampening or privacy",
      "Uncalibrated natural glare",
    ],
    afterSpecs: [
      "Italian Calacatta bookmatched sintered wall",
      "Concealed 3000K cove lighting & magnetic tracks",
      "Acoustic solid teak slat space partitions",
      "Custom textured bouclÃ© modular lounge seating",
    ],
    turnaround: "42 Days Turnkey Execution",
  },
  {
    id: "kitchen-suite",
    title: "Monolithic Gourmet Island Culinary Suite",
    location: "Anna Nagar, Chennai",
    roomType: "Modular Kitchen Architecture",
    beforeImg: "/images/raw_unfurnished_kitchen.webp",
    afterImg: "/images/luxury_kitchen_suite.webp",
    beforeTag: "BEFORE Â· RAW UNPLASTERED BRICK & PIPES",
    afterTag: "AFTER Â· GERMAN BLUM & CALACATTA MONOLITH",
    beforeSpecs: [
      "Rough unplastered walls & exposed pipes",
      "Non-ergonomic floor layout & bare wires",
      "Dampness prone open masonry",
      "Zero organized storage or ventilation",
    ],
    afterSpecs: [
      "Seamless Calacatta quartz waterfall island",
      "German Blum Servo-Drive electric lift cabinets",
      "Fluted dark walnut anti-fingerprint joinery",
      "Integrated smart lighting & concealed appliances",
    ],
    turnaround: "38 Days Turnkey Execution",
  },
];

export default function TransformationSplitSlider({
  onOpenConsultation,
}: TransformationSplitSliderProps) {
  const [selectedPairIndex, setSelectedPairIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(50); // percentage (0 to 100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const pair = TRANSFORMATION_PAIRS[selectedPairIndex];

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const clampedPercentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(clampedPercentage);
  }, []);

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      handleMove(e.clientX);
    };

    const handleGlobalTouchMove = (e: TouchEvent) => {
      if (!isDragging || e.touches.length === 0) return;
      handleMove(e.touches[0].clientX);
    };

    const handleGlobalMouseUp = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener("mousemove", handleGlobalMouseMove);
      window.addEventListener("mouseup", handleGlobalMouseUp);
      window.addEventListener("touchmove", handleGlobalTouchMove);
      window.addEventListener("touchend", handleGlobalMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleGlobalMouseMove);
      window.removeEventListener("mouseup", handleGlobalMouseUp);
      window.removeEventListener("touchmove", handleGlobalTouchMove);
      window.removeEventListener("touchend", handleGlobalMouseUp);
    };
  }, [isDragging, handleMove]);

  return (
    <section
      id="transformation"
      className="py-24 bg-[#FAFAF8] text-[#121110] relative overflow-hidden select-none border-t border-b border-[#EAE7E1]"
    >
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#C8A265]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-[#A85A32]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-white text-[#A85A32] text-[10px] font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3 border border-[#EAE7E1] shadow-xs">
            <MoveHorizontal className="w-3.5 h-3.5" />
            <span>INTERACTIVE METAMORPHOSIS SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#121110] font-sans">
            From Raw Concrete to Bespoke Sanctuary
          </h2>
          <p className="text-[#66615B] text-sm mt-3 leading-relaxed font-medium">
            Drag the slider across the frame to witness how Nuform turns an empty, unplastered shell into an architectural masterpiece in under 45 days.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-[#121110] via-[#C8A265] to-[#A85A32] mx-auto mt-4 rounded-full" />
        </div>

        {/* SPACE TOGGLE TABS */}
        <div className="flex items-center justify-center gap-3 mb-8">
          {TRANSFORMATION_PAIRS.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => {
                setSelectedPairIndex(idx);
                setSliderPos(50);
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                idx === selectedPairIndex
                  ? "bg-[#121110] text-white shadow-lg shadow-black/10 scale-105"
                  : "bg-white text-[#66615B] border border-[#EAE7E1] hover:border-[#121110]/40 hover:text-[#121110]"
              }`}
            >
              {p.roomType}
            </button>
          ))}
        </div>

        {/* INTERACTIVE COMPARISON SLIDER CANVAS */}
        <div
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onTouchStart={handleMouseDown}
          onClick={(e) => handleMove(e.clientX)}
          className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-3xl overflow-hidden border border-[#EAE7E1] shadow-[0_20px_50px_rgba(0,0,0,0.08)] cursor-ew-resize group"
        >
          {/* 1. AFTER IMAGE (BACKGROUND LAYER - RIGHT SIDE) */}
          <div className="absolute inset-0 w-full h-full">
            <img
              src={pair.afterImg}
              alt="After Furnished"
              className="w-full h-full object-cover object-center"
            />
            {/* Subtle Gradient for specs */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

            {/* AFTER FLOATING BADGE (TOP RIGHT) */}
            <div className="absolute top-6 right-6 z-20 pointer-events-none">
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/95 backdrop-blur-md border border-[#EAE7E1] text-[#121110] text-[10px] sm:text-xs font-black uppercase tracking-wider shadow-xl">
                <Sparkles className="w-3.5 h-3.5 text-[#C8A265]" />
                <span>{pair.afterTag}</span>
              </span>
            </div>

            {/* AFTER SPECS LIST (BOTTOM RIGHT) */}
            <div className="absolute bottom-6 right-6 z-20 max-w-xs text-right hidden sm:block pointer-events-none">
              <span className="text-[10px] font-bold text-[#C8A265] uppercase tracking-widest block mb-2">
                Turnkey Execution Specs:
              </span>
              <ul className="space-y-1">
                {pair.afterSpecs.map((spec, i) => (
                  <li key={i} className="text-[11px] text-white flex items-center justify-end gap-1.5 font-medium drop-shadow-md">
                    <span>{spec}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C8A265] shrink-0" />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 2. BEFORE IMAGE (CLIPPED FOREGROUND LAYER - LEFT SIDE) */}
          <div
            style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}
            className="absolute inset-0 w-full h-full transition-none pointer-events-none"
          >
            <img
              src={pair.beforeImg}
              alt="Before Unfurnished"
              className="w-full h-full object-cover object-center filter grayscale-[30%] contrast-110"
            />
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

            {/* BEFORE FLOATING BADGE (TOP LEFT) */}
            <div className="absolute top-6 left-6 z-20 pointer-events-none">
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black/85 backdrop-blur-md border border-white/30 text-white text-[10px] sm:text-xs font-black uppercase tracking-wider shadow-xl">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                <span>{pair.beforeTag}</span>
              </span>
            </div>

            {/* BEFORE SPECS LIST (BOTTOM LEFT) */}
            <div className="absolute bottom-6 left-6 z-20 max-w-xs text-left hidden sm:block pointer-events-none">
              <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest block mb-2">
                Raw Condition Checklist:
              </span>
              <ul className="space-y-1">
                {pair.beforeSpecs.map((spec, i) => (
                  <li key={i} className="text-[11px] text-gray-200 flex items-center gap-1.5 font-medium drop-shadow-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400 shrink-0" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 3. VERTICAL DIVIDER BAR WITH DRAGGABLE THUMB */}
          <div
            style={{ left: `${sliderPos}%` }}
            className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-[#C8A265] via-white to-[#C8A265] z-30 transform -translate-x-1/2 pointer-events-none shadow-[0_0_15px_rgba(200,162,101,0.8)]"
          >
            {/* Circular Thumb Handle */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white border-2 border-[#121110] shadow-2xl flex items-center justify-center text-[#121110] group-hover:scale-110 transition-transform">
              <MoveHorizontal className="w-5 h-5 text-[#121110]" />
            </div>
          </div>

          {/* CENTER INSTRUCTION OVERLAY (DISAPPEARS WHEN DRAGGED) */}
          {sliderPos === 50 && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 mt-12 z-20 bg-black/75 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 text-[10px] text-white tracking-widest uppercase pointer-events-none animate-pulse">
              â—€ Drag to Compare Transformation â–¶
            </div>
          )}
        </div>

        {/* BOTTOM CALLOUT & CONSULTATION LOCK-IN */}
        <div className="mt-8 p-6 sm:p-8 rounded-3xl bg-white border border-[#EAE7E1] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-[10px] font-extrabold text-[#A85A32] uppercase tracking-widest block">
              {pair.location} Â· {pair.turnaround}
            </span>
            <h3 className="text-xl font-bold text-[#121110] uppercase tracking-tight">
              Have a raw flat or bare villa in Chennai ready for transformation?
            </h3>
            <p className="text-xs text-[#66615B]">
              Get a full 3D spatial walkthrough and precision cost breakdown tailored to your floor plan.
            </p>
          </div>

          <button
            onClick={() => onOpenConsultation(`Transformation: ${pair.title}`)}
            className="bg-[#121110] hover:bg-[#A85A32] text-white font-extrabold text-xs px-8 py-4 rounded-full transition-all shadow-md hover:scale-105 flex items-center gap-2 cursor-pointer border border-[#121110] uppercase tracking-wider shrink-0"
          >
            <span>Transform Your Space</span>
            <ArrowRight className="w-4 h-4 text-[#C8A265]" />
          </button>
        </div>

      </div>
    </section>
  );
}

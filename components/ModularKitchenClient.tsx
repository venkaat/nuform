"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import SearchModal from "@/components/SearchModal";
import ConsultationModal from "@/components/ConsultationModal";
import {
  ChefHat,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Ruler,
  Home,
  Sparkles,
  Triangle,
  Layers,
  ShieldCheck,
} from "lucide-react";

interface KitchenLayoutType {
  id: string;
  number: string;
  title: string;
  tagline: string;
  bestFor: string;
  dimensions: string;
  workTriangle: string;
  storageLevel: string;
  image: string;
  overview: string;
  indianContext: string;
  pros: string[];
  cons: string[];
  nuformTip: string;
  consultationTopic: string;
}

const KITCHEN_LAYOUTS: KitchenLayoutType[] = [
  {
    id: "l-shaped",
    number: "01",
    title: "L-Shaped Modular Kitchen",
    tagline: "Two Adjacent Walls Â· Unobstructed Work Triangle",
    bestFor: "Small to Medium Indian Apartments (2BHK / 3BHK)",
    dimensions: "Min. 8 ft Ã— 10 ft (approx. 80 sq. ft.)",
    workTriangle: "Balanced 90Â° Triangle",
    storageLevel: "High (with Corner Units)",
    image: "/images/modular-kitchen/l-shaped-kitchen.webp",
    overview:
      "Utilizing two perpendicular adjoining walls at a right angle, the L-Shaped kitchen is one of the most versatile layouts for modern Indian apartments. It establishes a seamless work triangle connecting the refrigerator, sink, and cooktop while leaving the center of the floor open.",
    indianContext:
      "Because two sides remain open, an L-Shaped layout prevents traffic bottlenecks and easily leaves room for a compact breakfast nook or dining table without crowding the cook.",
    pros: [
      "Makes smart use of corner spaces with Magic Corners or Lazy Susan carousels",
      "Creates an open-concept flow with space for a small dining corner",
      "Prevents movement bottlenecks so two people can prep comfortably",
    ],
    cons: [
      "Corner base cabinets can turn into dead zones without specialized pull-out hardware",
      "Less suited for large-scale simultaneous multi-chef cooking",
    ],
    nuformTip:
      "Pair the corner base unit with a German Blum LeMans or Magic Corner tray and install a tall appliance garage for mixer-grinders and pressure cookers.",
    consultationTopic: "Modular Kitchen (L-Shaped)",
  },
  {
    id: "u-shaped",
    number: "02",
    title: "U-Shaped Modular Kitchen",
    tagline: "Three Adjoining Walls Â· Maximum Prep & Storage",
    bestFor: "Spacious Indian Villas, Independent Homes & Joint Families",
    dimensions: "Min. 10 ft Ã— 10 ft (approx. 100 sq. ft.) Â· 4â€“5 ft aisle",
    workTriangle: "Tight, Minimal-Step Triangle",
    storageLevel: "Maximum Capacity",
    image: "/images/modular-kitchen/u-shaped-kitchen.webp",
    overview:
      "Also known as a Horseshoe kitchen, the U-Shaped layout wraps continuous cabinetry and countertops around three adjoining walls. It creates a self-contained culinary cockpit with unmatched continuous worktop length.",
    indianContext:
      "Ideal for joint families or homes that stock bulk grains, spices, large handis, kadhais, and multiple countertop appliancesâ€”every inch of wall space works hard.",
    pros: [
      "Offers maximum storage capacity and expansive continuous countertop area",
      "Ultra-efficient work triangle with minimal steps between fridge, sink, and hob",
      "Easily accommodates multiple family members cooking simultaneously",
    ],
    cons: [
      "Can feel enclosed in smaller rooms unless paired with bright 3000K cove and task lighting",
      "Features two blind corners that require corner pull-out mechanisms",
    ],
    nuformTip:
      "Dedicate one wing to wet utility & dishwashing, the center wall to high-heat tadka cooking & chimney extraction, and the third wing to a tall dry pantry & built-in oven tower.",
    consultationTopic: "Modular Kitchen (U-Shaped)",
  },
  {
    id: "parallel",
    number: "03",
    title: "Parallel / Galley Modular Kitchen",
    tagline: "Dual Facing Counters Â· Strict Wet & Dry Zoning",
    bestFor: "Narrow or Rectangular Urban Apartment Kitchens",
    dimensions: "4â€“5 ft Central Aisle Clearance Between Counters",
    workTriangle: "Single-Pivot Linear Triangle",
    storageLevel: "High (Zero Dead Corners)",
    image: "/images/modular-kitchen/parallel-kitchen.webp",
    overview:
      "Consisting of two long, parallel counters facing each other across a straight central aisle, the Galley layout is prized by professional chefs and Indian households alike for its pure ergonomic speed.",
    indianContext:
      "Separates the kitchen cleanly into Wet and Dry zonesâ€”placing the sink and chopping station on one counter and the heavy gas stove, chimney, and tall pantry on the opposing counter.",
    pros: [
      "Ultimate ergonomic efficiency where every zone is just a single pivot away",
      "Clear Wet vs. Dry division minimizes clutter during elaborate Indian meals",
      "Zero awkward corner cabinets, keeping modular hardware costs lower",
    ],
    cons: [
      "Can feel like a high-traffic corridor if it leads straight into a utility balcony",
      "Limited room to fit an internal breakfast table inside the kitchen",
    ],
    nuformTip:
      "Maintain at least 4 feet between facing counters so opposing Blum drawers and dishwasher doors can open simultaneously without collision.",
    consultationTopic: "Modular Kitchen (Parallel / Galley)",
  },
  {
    id: "straight",
    number: "04",
    title: "Straight (Single-Wall) Modular Kitchen",
    tagline: "Single-Wall Precision Â· Compact Urban Efficiency",
    bestFor: "Studio Apartments, 1BHK Flats & Loft Spaces",
    dimensions: "8â€“12 ft Linear Wall Run Â· Minimal Floor Footprint",
    workTriangle: "Linear Sequence (Fridge â†’ Sink â†’ Hob)",
    storageLevel: "Compact (Expandable Vertically)",
    image: "/images/modular-kitchen/straight-kitchen.webp",
    overview:
      "All base cabinets, overhead storage, sink, cooktop, and appliances are aligned seamlessly along a single wall. When square footage is at an absolute premium, a Straight kitchen keeps everything within arm's reach while keeping the room airy.",
    indianContext:
      "Perfect for compact city flats, bachelor pads, or secondary pantry kitchens where preserving open living floor area matters most.",
    pros: [
      "Maximum floor-space savings, leaving the rest of the apartment completely open",
      "Most economical to build and install with linear plumbing and electrical points",
      "Fast and effortless to wipe down and maintain daily",
    ],
    cons: [
      "Linear flow stretches the classic work triangle rather than triangulating it",
      "Limited countertop prep width and base storage capacity",
    ],
    nuformTip:
      "Go vertical up to the ceiling with double-tier loft cabinets and fluted glass upper shutters to nearly double dry-ration storage without eating into floor space.",
    consultationTopic: "Modular Kitchen (Straight / Single-Wall)",
  },
  {
    id: "open",
    number: "05",
    title: "Open Modular Kitchen",
    tagline: "Zero Partition Walls Â· Social Living Integration",
    bestFor: "Modern Open-Concept Urban Apartments & Entertaining Homes",
    dimensions: "Flexible Shared Living-Dining Footprint (L-Shape + Peninsula)",
    workTriangle: "Connected Social Triangle",
    storageLevel: "Medium to High",
    image: "/images/modular-kitchen/open-kitchen.webp",
    overview:
      "Eliminating full structural partition walls, an Open Modular Kitchen merges seamlessly into the living and dining areasâ€”often anchored by a refined peninsula counter that subtly defines the cooking boundary.",
    indianContext:
      "Makes compact urban homes look dramatically larger, brighter, and more welcoming while allowing the cook to converse effortlessly with family and guests.",
    pros: [
      "Makes apartments feel significantly larger, brighter, and more expansive",
      "Fosters social interaction while prepping meals or hosting friends",
      "Allows natural daylight from living room windows to flood the kitchen",
    ],
    cons: [
      "Unwashed cookware and prep clutter remain visible from the living room",
      "Indian tadka smoke and spice aromas travel easily without high-capacity extraction",
    ],
    nuformTip:
      "Specify a 1200+ mÂ³/hr baffle-filter auto-clean chimney and concealed pocket-door tall units so spices and small appliances tuck cleanly out of sight.",
    consultationTopic: "Modular Kitchen (Open Plan)",
  },
  {
    id: "island",
    number: "06",
    title: "Island Modular Kitchen",
    tagline: "Monolithic Centerpiece Â· Luxury Prep & Dining Hub",
    bestFor: "Large Luxury Villas, Penthouses & Expansive Open Plans",
    dimensions: "Min. 12 ft Ã— 10 ft Â· 3.5â€“4 ft Clearance Around Island",
    workTriangle: "Multi-Zone Social Triangle",
    storageLevel: "Ultra-High (Wall + Under-Island)",
    image: "/images/modular-kitchen/island-kitchen.webp",
    overview:
      "Combining a primary wall layout (L-shaped or straight) with a freestanding central island counter, the Island Modular Kitchen delivers pinnacle architectural prestige and unmatched functional versatility.",
    indianContext:
      "The central quartz waterfall island serves simultaneously as a morning breakfast counter, chai & coffee bar, baking or secondary prep zone, and deep drawer storage hub.",
    pros: [
      "Iconic luxury focal point with extra prep surface and built-in breakfast seating",
      "Ideal hub for entertaining guests while plating or serving meals",
      "Adds generous deep pot-and-pan drawer storage underneath the island",
    ],
    cons: [
      "Unsuitable for compact or narrow kitchens where an island blocks circulation",
      "Higher civil & installation cost if plumbing or gas lines route beneath the floor",
    ],
    nuformTip:
      "Keep heavy tadka cooking and the main ducted chimney on the back wall, and reserve your seamless Calacatta waterfall island for prep, plating, and bar seating.",
    consultationTopic: "Modular Kitchen (Island)",
  },
];

export default function ModularKitchenClient() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("Modular Kitchen");

  const handleOpenConsultation = (serviceName?: string) => {
    setSelectedService(serviceName || "Modular Kitchen");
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
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#66615B] hover:text-[#A85A32] transition-colors mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to NÃ¼form Home</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#EAE7E1] shadow-2xs">
                  <ChefHat className="w-3.5 h-3.5 text-[#A85A32]" />
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#A85A32]">
                    INDIAN HOME KITCHEN ARCHITECTURE GUIDE
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#121110] leading-[1.03]">
                  6 Types of{" "}
                  <span className="bg-gradient-to-r from-[#A85A32] via-[#C8A265] to-[#121110] bg-clip-text text-transparent">
                    Modular Kitchen
                  </span>{" "}
                  Design
                </h1>

                <p className="text-sm sm:text-base text-[#45403B] leading-relaxed font-medium max-w-2xl">
                  Selecting the right kitchen layout determines your daily workflow, the{" "}
                  <strong className="text-[#121110]">Golden Work Triangle</strong> (hob, sink, and refrigerator), storage volume for Indian cookware, and overall ventilation. Explore all six architectural configurations engineered for Indian apartments, villas, and studios.
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {KITCHEN_LAYOUTS.map((layout) => (
                    <a
                      key={layout.id}
                      href={`#${layout.id}`}
                      className="px-3.5 py-2 rounded-full bg-white hover:bg-[#121110] hover:text-white border border-[#EAE7E1] text-[11px] font-extrabold uppercase tracking-wider text-[#121110] transition-all shadow-2xs"
                    >
                      {layout.number} Â· {layout.title.replace(" Modular Kitchen", "")}
                    </a>
                  ))}
                </div>
              </div>

              {/* Right Quick Engineering Card */}
              <div className="lg:col-span-5 bg-[#121110] text-white rounded-3xl p-6 sm:p-8 border border-[#2E2924] shadow-2xl space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#C8A265]">
                    NÃœFORM CULINARY STANDARDS
                  </span>
                  <Triangle className="w-4 h-4 text-[#C8A265]" />
                </div>

                <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight leading-snug">
                  Engineered for Indian Cooking & Zero-Dust Fit
                </h2>

                <div className="space-y-3 text-xs text-[#DED6C9]">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#C8A265] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">IS:710 BWP Marine Plywood</strong> core built to withstand Indian steam, heat, and heavy wet-zone usage.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Layers className="w-4 h-4 text-[#C8A265] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">German Blum Soft-Close</strong> tandem boxes & corner carousels rated for heavy cast-iron and steel vessels.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-[#C8A265] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">0.1mm CNC Factory Joinery</strong> with seamless Calacatta quartz or granite countertops in 45 days.
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenConsultation("Modular Kitchen")}
                  className="w-full bg-[#A85A32] hover:bg-[#C8A265] hover:text-[#121110] text-white py-3.5 px-6 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <span>Book Free 3D Kitchen Design Session</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* THE 6 MODULAR KITCHEN TYPES */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
            {KITCHEN_LAYOUTS.map((layout, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <article
                  key={layout.id}
                  id={layout.id}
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
                        src={layout.image}
                        alt={layout.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-[#121110]/90 backdrop-blur-md border border-[#C8A265]/40 text-[10px] font-mono font-black uppercase tracking-widest text-[#C8A265]">
                          TYPE {layout.number} / 06
                        </span>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-white/95 bg-black/55 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15">
                          {layout.tagline}
                        </span>
                      </div>
                    </div>

                    {/* Quick Specs Bar below Image */}
                    <div className="grid grid-cols-2 gap-3 mt-4">
                      <div className="bg-white border border-[#EAE7E1] rounded-2xl p-3.5">
                        <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#A85A32] mb-1">
                          <Ruler className="w-3.5 h-3.5" />
                          <span>Ideal Dimensions</span>
                        </div>
                        <p className="text-xs font-bold text-[#121110]">
                          {layout.dimensions}
                        </p>
                      </div>
                      <div className="bg-white border border-[#EAE7E1] rounded-2xl p-3.5">
                        <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#A85A32] mb-1">
                          <Home className="w-3.5 h-3.5" />
                          <span>Best Suited For</span>
                        </div>
                        <p className="text-xs font-bold text-[#121110]">
                          {layout.bestFor}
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
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#A85A32] block mb-1.5">
                        LAYOUT {layout.number} Â· {layout.workTriangle.toUpperCase()}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#121110] leading-tight">
                        {layout.title}
                      </h2>
                    </div>

                    <p className="text-sm text-[#45403B] leading-relaxed font-medium">
                      {layout.overview}
                    </p>
                    <p className="text-xs text-[#66615B] leading-relaxed border-l-2 border-[#C8A265] pl-3.5">
                      <strong className="text-[#121110]">Why it works for Indian homes:</strong>{" "}
                      {layout.indianContext}
                    </p>

                    {/* Pros & Considerations */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      <div className="bg-white rounded-2xl p-4 border border-[#EAE7E1]">
                        <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#121110] mb-2.5 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-[#A85A32]" />
                          <span>Key Advantages</span>
                        </h3>
                        <ul className="space-y-2 text-xs text-[#45403B]">
                          {layout.pros.map((pro) => (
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
                          {layout.cons.map((con) => (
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
                          NÃœFORM ARCHITECT TIP
                        </span>
                        <p className="text-xs text-[#EBE5DA]/90 leading-relaxed">
                          {layout.nuformTip}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleOpenConsultation(layout.consultationTopic)}
                        className="shrink-0 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#C8A265] hover:bg-white text-[#121110] text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer"
                      >
                        <span>Customize This</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SIDE-BY-SIDE COMPARISON MATRIX */}
        <section className="py-16 sm:py-20 bg-[#FAFAF8] border-t border-[#EAE7E1]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#A85A32] block mb-2">
                QUICK SELECTION MATRIX
              </span>
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#121110]">
                Compare All 6 Kitchen Layouts
              </h2>
              <p className="text-xs sm:text-sm text-[#66615B] mt-2 font-medium">
                Match your floor plan footprint, work triangle, and storage needs at a glance.
              </p>
            </div>

            <div className="overflow-x-auto rounded-3xl border border-[#EAE7E1] bg-white shadow-sm">
              <table className="w-full text-left border-collapse min-w-[760px]">
                <thead>
                  <tr className="bg-[#121110] text-white text-[10px] font-extrabold uppercase tracking-widest">
                    <th className="py-4 px-5">Layout Type</th>
                    <th className="py-4 px-5">Best Indian Home Fit</th>
                    <th className="py-4 px-5">Recommended Footprint</th>
                    <th className="py-4 px-5">Work Triangle</th>
                    <th className="py-4 px-5">Storage Capacity</th>
                    <th className="py-4 px-5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE7E1] text-xs">
                  {KITCHEN_LAYOUTS.map((layout) => (
                    <tr
                      key={layout.id}
                      className="hover:bg-[#FAFAF8] transition-colors"
                    >
                      <td className="py-4 px-5 font-black text-[#121110]">
                        <a href={`#${layout.id}`} className="hover:text-[#A85A32]">
                          {layout.number}. {layout.title.replace(" Modular Kitchen", "")}
                        </a>
                      </td>
                      <td className="py-4 px-5 text-[#45403B] font-medium">
                        {layout.bestFor}
                      </td>
                      <td className="py-4 px-5 font-mono text-[11px] text-[#66615B]">
                        {layout.dimensions}
                      </td>
                      <td className="py-4 px-5 text-[#45403B] font-semibold">
                        {layout.workTriangle}
                      </td>
                      <td className="py-4 px-5">
                        <span className="px-2.5 py-1 rounded-full bg-[#F7F6F2] border border-[#EAE7E1] text-[10px] font-bold text-[#A85A32]">
                          {layout.storageLevel}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <button
                          type="button"
                          onClick={() => handleOpenConsultation(layout.consultationTopic)}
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
              45-DAY TURNKEY EXECUTION Â· ANNA NAGAR STUDIO
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">
              Not Sure Which Layout Fits Your Floor Plan?
            </h2>
            <p className="text-sm text-[#DED6C9]/85 max-w-2xl mx-auto leading-relaxed">
              Share your builder floor plan or book a free laser site measurement with Lead Architect Ranjith Parameswaran to preview your exact kitchen in photorealistic 3D before fabrication begins.
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap pt-2">
              <button
                type="button"
                onClick={() => handleOpenConsultation("Modular Kitchen")}
                className="px-8 py-4 rounded-full bg-[#A85A32] hover:bg-[#C8A265] hover:text-[#121110] text-white text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer shadow-lg inline-flex items-center gap-2"
              >
                <span>Schedule Free 3D Kitchen Session</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/"
                className="px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold uppercase tracking-wider transition-all"
              >
                Explore All NÃ¼form Services
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Modals */}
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

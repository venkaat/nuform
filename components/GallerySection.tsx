"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Expand, Layers, Sparkles, X } from "lucide-react";

type GalleryCategory =
  | "All Works"
  | "Commercial & Cafes"
  | "Residential Interiors"
  | "Modular Kitchens"
  | "Ceilings & Soundproofing"
  | "ACP & Facades";

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: Exclude<GalleryCategory, "All Works">;
  serviceLabel: string;
  spec: string;
  featured?: boolean;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "igloo-cafe-arch",
    src: "/images/gallery/igloo-cafe-biophilic-arch.webp",
    title: "Igloo Cafe — Biophilic Arch Alcove",
    category: "Commercial & Cafes",
    serviceLabel: "Commercial Turnkey Interiors",
    spec: "Textured Arches • Suspended Greens • Rattan Seating",
    featured: true,
  },
  {
    id: "wok-masters-dining",
    src: "/images/gallery/wok-masters-fluted-oak-dining.webp",
    title: "Wok Masters — Fluted Oak Dining Suite",
    category: "Commercial & Cafes",
    serviceLabel: "Commercial Turnkey Interiors",
    spec: "Fluted Timber Panelling • Globe Pendants • Bespoke Booths",
    featured: true,
  },
  {
    id: "vocal-podcast-studio",
    src: "/images/gallery/vocal-podcast-acoustic-studio.webp",
    title: "Vocal & Podcast Recording Studio",
    category: "Ceilings & Soundproofing",
    serviceLabel: "Soundproofing Studio",
    spec: "Geometric PET Acoustic Felt • NRC 0.85+ • Double-Glazed Partition",
    featured: true,
  },
  {
    id: "sunlit-modular-kitchen",
    src: "/images/gallery/sunlit-white-modular-kitchen.webp",
    title: "Sunlit Fluted-Glass Modular Kitchen",
    category: "Modular Kitchens",
    serviceLabel: "Modular Kitchen",
    spec: "Tinted Profile Glass • Veined Marble Wall • Matte PU Finish",
    featured: true,
  },
  {
    id: "wok-to-walk-facade",
    src: "/images/gallery/wok-to-walk-acp-facade.webp",
    title: "Wok to Walk — Architectural ACP Storefront",
    category: "ACP & Facades",
    serviceLabel: "ACP Cladding",
    spec: "CNC Grooved Red & Charcoal ACP • 3D Backlit Channel Letters",
    featured: true,
  },
  {
    id: "luxury-dining-cove",
    src: "/images/gallery/luxury-dining-circular-cove.webp",
    title: "Grand Circular Cove Dining Residence",
    category: "Residential Interiors",
    serviceLabel: "False Ceiling & Residences",
    spec: "Recessed Ring Cove • Black Profile Partition • High-Gloss Floor",
    featured: true,
  },
  {
    id: "bookmatched-marble-wall",
    src: "/images/gallery/bookmatched-marble-tv-wall.webp",
    title: "Backlit Bookmatched Marble Media Wall",
    category: "Residential Interiors",
    serviceLabel: "Residential Turnkey Interiors",
    spec: "Warm Halo LED Trim • Floating Teak Console • Veined Stone",
  },
  {
    id: "checkered-acoustic-studio",
    src: "/images/gallery/checkered-acoustic-felt-studio.webp",
    title: "Acoustic Mastering & Media Lounge",
    category: "Ceilings & Soundproofing",
    serviceLabel: "Soundproofing Studio",
    spec: "Checkered Navy Acoustic Baffles • Bass Corner Treatment",
  },
  {
    id: "matte-grey-gola-kitchen",
    src: "/images/gallery/matte-grey-gola-modular-kitchen.webp",
    title: "Handleless Gola Profile Kitchen",
    category: "Modular Kitchens",
    serviceLabel: "Modular Kitchen",
    spec: "Charcoal & Champagne Satin Laminates • Under-Cabinet LED",
  },
  {
    id: "mitham-cafe-acp-glass",
    src: "/images/gallery/mitham-cafe-red-acp-glass.webp",
    title: "Mitham Cafe — High-Gloss ACP & Glazing",
    category: "ACP & Facades",
    serviceLabel: "ACP Cladding & Toughened Glass",
    spec: "PVDF Gloss ACP Cladding • 12mm Toughened Patch-Fitted Glass",
  },
  {
    id: "igloo-cafe-hall",
    src: "/images/gallery/igloo-cafe-dining-hall.webp",
    title: "Igloo Cafe — Full Dining Hall & Ceiling",
    category: "Commercial & Cafes",
    serviceLabel: "Commercial Turnkey Interiors",
    spec: "Terracotta Sculpted Arches • Suspended Pergola Greenery",
  },
  {
    id: "slatted-timber-baffle",
    src: "/images/gallery/slatted-timber-baffle-ceiling.webp",
    title: "Slatted Timber Baffle False Ceiling",
    category: "Ceilings & Soundproofing",
    serviceLabel: "False Ceiling",
    spec: "Linear WPC Timber Louvers • Recessed 3000K Wash",
  },
  {
    id: "residential-arched-divider",
    src: "/images/gallery/residential-arched-timber-divider.webp",
    title: "Arched Timber Grid Living-Dining Divider",
    category: "Residential Interiors",
    serviceLabel: "Residential Turnkey Interiors",
    spec: "Custom Joinery Screen • Concealed Crockery Storage",
  },
  {
    id: "qubes-night-pergola",
    src: "/images/gallery/qubes-night-lit-pergola-facade.webp",
    title: "Qubes — Night-Lit Commercial Courtyard",
    category: "ACP & Facades",
    serviceLabel: "ACP Cladding & Aluminium Work",
    spec: "Architectural Black MS & ACP Canopy • Warm Edison Festoon",
  },
  {
    id: "wok-masters-counter",
    src: "/images/gallery/wok-masters-service-counter.webp",
    title: "Wok Masters — Service Counter & Pass",
    category: "Commercial & Cafes",
    serviceLabel: "Commercial Turnkey Interiors",
    spec: "Bespoke Tile Frontage • Fluted Timber & Brass Accents",
  },
  {
    id: "geometric-led-ceiling",
    src: "/images/gallery/geometric-led-profile-ceiling.webp",
    title: "Geometric Flush-LED Gypsum Ceiling",
    category: "Ceilings & Soundproofing",
    serviceLabel: "False Ceiling",
    spec: "12.5mm Moisture-Resistant Gypsum • Angular Recessed Profiles",
  },
  {
    id: "wok-to-walk-kitchen",
    src: "/images/gallery/wok-to-walk-commercial-kitchen.webp",
    title: "Wok to Walk — Commercial Front-of-House",
    category: "Commercial & Cafes",
    serviceLabel: "Toughened Glass & Commercial Fitout",
    spec: "Red Powder-Coated Aluminium Frames • Toughened Display Glass",
  },
  {
    id: "fluted-walnut-cnc",
    src: "/images/gallery/fluted-walnut-cnc-ceiling.webp",
    title: "Fluted Walnut & Backlit CNC Ceiling",
    category: "Residential Interiors",
    serviceLabel: "False Ceiling & PVC Works",
    spec: "CNC Jaali Diffuser • Vertical Walnut WPC Louvers",
  },
  {
    id: "finished-studio-charcoal",
    src: "/images/gallery/finished-studio-charcoal-slats.webp",
    title: "Executive Acoustic Studio Suite",
    category: "Ceilings & Soundproofing",
    serviceLabel: "Soundproofing Studio",
    spec: "Charcoal Baffle Grid Ceiling • Full-Height Acoustic Mirrors",
  },
  {
    id: "warm-curved-cove",
    src: "/images/gallery/warm-curved-cove-ceiling.webp",
    title: "Minimal Curved Cove Gypsum Ceiling",
    category: "Ceilings & Soundproofing",
    serviceLabel: "False Ceiling",
    spec: "Seamless Filleted Gypsum Drops • 3000K Indirect Wash",
  },
  {
    id: "contemporary-lounge-brick",
    src: "/images/gallery/contemporary-lounge-brick-divider.webp",
    title: "Contemporary Lounge & Brick-Screen Partition",
    category: "Residential Interiors",
    serviceLabel: "Residential Turnkey Interiors",
    spec: "Mosaic Column Cladding • Track Spotlights • Open Screen",
  },
  {
    id: "double-height-stairwell",
    src: "/images/gallery/double-height-stairwell-cove.webp",
    title: "Double-Height Stairwell Cove Architecture",
    category: "Residential Interiors",
    serviceLabel: "False Ceiling",
    spec: "Multi-Tier Floating Gypsum Bulkhead • Vertical Shaft Glow",
  },
  {
    id: "studio-grid-fluted",
    src: "/images/gallery/studio-grid-ceiling-fluted-wall.webp",
    title: "Matte Black Linear Profile Studio",
    category: "Ceilings & Soundproofing",
    serviceLabel: "False Ceiling & Soundproofing Studio",
    spec: "Exposed Grid Recessed Strips • Timber Fluted Acoustic Backing",
  },
  {
    id: "rosewood-wardrobe",
    src: "/images/gallery/rosewood-sliding-wardrobe.webp",
    title: "Floor-to-Ceiling Rosewood Sliding Wardrobe",
    category: "Residential Interiors",
    serviceLabel: "Residential Turnkey Interiors",
    spec: "High-Gloss Veneer & Brushed Aluminium Trim • Integrated Lofts",
  },
];

const CATEGORIES: GalleryCategory[] = [
  "All Works",
  "Commercial & Cafes",
  "Residential Interiors",
  "Modular Kitchens",
  "Ceilings & Soundproofing",
  "ACP & Facades",
];

interface GallerySectionProps {
  onOpenConsultation: (preselectService?: string) => void;
}

export default function GallerySection({ onOpenConsultation }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All Works");
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All Works") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const visibleItems = useMemo(() => {
    if (activeCategory !== "All Works" || showAll) return filteredItems;
    return filteredItems.slice(0, 12);
  }, [activeCategory, filteredItems, showAll]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  return (
    <section
      id="gallery"
      className="relative w-full bg-[#FAFAF8] border-t border-[#EAE7E1] py-20 lg:py-28 px-4 sm:px-8 lg:px-14"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#121110]/5 border border-[#121110]/10 mb-5">
              <Sparkles className="w-3.5 h-3.5 text-[#A85A32]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A85A32]">
                Executed Portfolio • {GALLERY_ITEMS.length} Curated Works
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#121110] tracking-tight leading-[1.08] mb-4">
              Built on Site.{" "}
              <span className="italic font-light text-[#6E675F]">
                Delivered to Specification.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#5C554E] leading-relaxed">
              Every photograph below is from a completed Nüform handover across cafes,
              studios, residences, kitchens, false ceilings, and ACP facades — compressed
              for instant browsing.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenConsultation("Portfolio Inquiry")}
            className="self-start lg:self-end inline-flex items-center gap-2.5 bg-[#121110] hover:bg-[#A85A32] text-[#FAFAF8] px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-colors shadow-lg shadow-[#121110]/10 cursor-pointer"
          >
            Commission Similar Work
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-10 pb-6 border-b border-[#EAE7E1]">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === "All Works"
                ? GALLERY_ITEMS.length
                : GALLERY_ITEMS.filter((i) => i.category === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.16em] font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#121110] text-[#FAFAF8] shadow-sm"
                    : "bg-white text-[#5C554E] border border-[#E5E0D8] hover:border-[#A85A32]/50 hover:text-[#121110]"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono text-[10px] ${
                    isActive ? "text-[#C8A265]" : "text-[#9A948C]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Gallery Editorial Masonry */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 lg:gap-6 space-y-5 lg:space-y-6">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="break-inside-avoid w-full block group relative text-left bg-white border border-[#EAE7E1] rounded-xl overflow-hidden shadow-xs hover:shadow-xl hover:border-[#C8A265]/60 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#A85A32]"
            >
              <div className="relative w-full overflow-hidden bg-[#F5F2EC]">
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121110]/35 via-transparent to-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Top Badge */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-[#121110]/70 backdrop-blur-md text-[9px] font-mono uppercase tracking-[0.16em] text-[#FAFAF8] border border-white/20 shadow-xs">
                    {item.category}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-white/95 text-[#121110] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                    <Expand className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-serif text-base text-[#121110] group-hover:text-[#A85A32] transition-colors line-clamp-1 mb-1">
                  {item.title}
                </h3>
                <p className="font-mono text-[10px] text-[#7A746C] line-clamp-1">
                  {item.spec}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Expand Remaining Projects Button when All Works is collapsed */}
        {activeCategory === "All Works" && !showAll && filteredItems.length > 12 && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-white border border-[#D8D3CA] hover:border-[#121110] text-[#121110] text-xs uppercase tracking-[0.18em] font-medium transition-all shadow-xs cursor-pointer"
            >
              <Layers className="w-4 h-4 text-[#A85A32]" />
              View All {filteredItems.length} Site Photographs
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#121110]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-[#1A1816] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close & Counter Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C8A265]">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
                <span className="hidden sm:inline-block text-white/25">•</span>
                <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.16em] text-white/70">
                  {activeLightboxItem.category}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close image preview"
                onClick={() => setLightboxIndex(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Lightbox Image Stage */}
            <div className="relative bg-[#0E0D0C] flex items-center justify-center max-h-[68vh]">
              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.title}
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />

              {/* Prev / Next Controls */}
              <button
                type="button"
                aria-label="Previous project photo"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                  )
                }
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#121110]/80 hover:bg-[#A85A32] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next project photo"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                }
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#121110]/80 hover:bg-[#A85A32] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Caption & CTA Footer */}
            <div className="px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl text-[#FAFAF8]">
                  {activeLightboxItem.title}
                </h3>
                <p className="font-mono text-xs text-white/65 mt-1">
                  {activeLightboxItem.spec}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const targetService = activeLightboxItem.serviceLabel;
                  setLightboxIndex(null);
                  onOpenConsultation(targetService);
                }}
                className="shrink-0 inline-flex items-center gap-2 bg-[#A85A32] hover:bg-[#8E4A27] text-white px-5 py-3 rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer"
              >
                Book Similar Project
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

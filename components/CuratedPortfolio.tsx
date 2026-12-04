"use client";

import React, { useState } from "react";
import { Heart, Sparkles, ArrowRight, MapPin, Layers } from "lucide-react";

interface CuratedPortfolioProps {
  onSelectProject: (projectName: string) => void;
  onShowToast: (message: string) => void;
}

const PORTFOLIO_PROJECTS = [
  {
    id: "proj-kitchen-1",
    title: "Tinted Glass & Quartz Modular Kitchen",
    filter: "kitchens",
    category: "Gourmet Culinary Suite",
    location: "Anna Nagar, Chennai",
    image: "/images/Kitchen/IMG_20251031_125838.webp",
    specs: "Fluted Glass Uppers Â· Veined Quartz Counter",
    sqft: "Modular Kitchen",
    tag: "MODULAR KITCHEN",
  },
  {
    id: "proj-ceiling-1",
    title: "Warm 3000K Curved Cove False Ceiling",
    filter: "ceilings",
    category: "False Ceiling & Lighting",
    location: "Chennai Residence",
    image: "/images/Falls_ceiling/IMG_1648.webp",
    specs: "Curved Gypsum Cove Â· Recessed Architectural Spots",
    sqft: "False Ceiling",
    tag: "FALSE CEILING",
  },
  {
    id: "proj-sound-1",
    title: "Checkerboard Acoustic Soundproof Suite",
    filter: "soundproofing",
    category: "Acoustic Soundproofing",
    location: "Chennai Studio",
    image: "/images/Soundproofing/IMG_2794.webp",
    specs: "High-Density Acoustic Felt Â· Treated Ceiling",
    sqft: "Soundproofing",
    tag: "SOUNDPROOFING",
  },
  {
    id: "proj-acp-1",
    title: "Mitham Cafe ACP Facade & 3D Signage",
    filter: "facades",
    category: "Exterior ACP Cladding",
    location: "Chennai Commercial",
    image: "/images/acp_cladding/IMG_2804.webp",
    specs: "Glossy PVDF ACP Cladding Â· Toughened Glass Front",
    sqft: "ACP Cladding",
    tag: "ACP CLADDING",
  },
  {
    id: "proj-kitchen-2",
    title: "Handleless Matte Gola Modular Kitchen",
    filter: "kitchens",
    category: "Contemporary Kitchen",
    location: "Chennai Residence",
    image: "/images/Kitchen/IMG_20251206_111724.webp",
    specs: "Black Gola Profile Â· Granite Countertop",
    sqft: "Modular Kitchen",
    tag: "MODULAR KITCHEN",
  },
  {
    id: "proj-sound-2",
    title: "Vocal & Podcast Acoustic Studio Booth",
    filter: "soundproofing",
    category: "Recording Studio Isolation",
    location: "Chennai Studio",
    image: "/images/Soundproofing/IMG_1511.webp",
    specs: "Geometric PET Felt Panels Â· Acoustic Isolation",
    sqft: "Soundproofing",
    tag: "SOUNDPROOFING",
  },
  {
    id: "proj-ceiling-2",
    title: "Igloo Commercial Greenery False Ceiling",
    filter: "ceilings",
    category: "Commercial Ceiling Design",
    location: "Chennai Retail",
    image: "/images/Falls_ceiling/IMG_0020.webp",
    specs: "Suspended Greenery Grid Â· Recessed LED Spots",
    sqft: "False Ceiling",
    tag: "FALSE CEILING",
  },
  {
    id: "proj-acp-2",
    title: "Igloo Cold Stone ACP & 3D Elevation",
    filter: "facades",
    category: "Commercial Facade",
    location: "Chennai Commercial",
    image: "/images/acp_cladding/IMG_20260419_070131.webp",
    specs: "Matte ACP Cladding Â· 3D Acrylic Channel Letters",
    sqft: "ACP Cladding",
    tag: "ACP CLADDING",
  },
  {
    id: "proj-1",
    title: "The Boat Club Penthouse",
    filter: "living",
    category: "Living Suite Sanctuary",
    location: "Boat Club Road, Chennai",
    image: "/images/luxury_living_suite.webp",
    specs: "Calacatta Gold Sintered Â· Fluted Oak",
    sqft: "4,200 sq.ft",
    tag: "FEATURED PENTHOUSE",
  },
];

const FILTER_TABS = [
  { id: "all", label: "All Curations" },
  { id: "kitchens", label: "Modular Kitchens" },
  { id: "ceilings", label: "False Ceilings" },
  { id: "soundproofing", label: "Soundproofing" },
  { id: "facades", label: "ACP Cladding" },
  { id: "living", label: "Living Suites" },
];

export default function CuratedPortfolio({ onSelectProject, onShowToast }: CuratedPortfolioProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [savedItems, setSavedItems] = useState<Record<string, boolean>>({
    "proj-1": true,
    "proj-4": true,
  });

  const toggleSave = (e: React.MouseEvent, projId: string, title: string) => {
    e.stopPropagation();
    setSavedItems((prev) => {
      const newState = !prev[projId];
      onShowToast(newState ? `Saved ${title} to your Lookbook!` : `Removed ${title} from Lookbook`);
      return { ...prev, [projId]: newState };
    });
  };

  const filteredProjects =
    activeFilter === "all"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.filter === activeFilter);

  return (
    <section id="projects" className="py-24 bg-[#FAFAF8] border-t border-[#EAE7E1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#A85A32] block mb-2">
            CURATED ARCHITECTURAL LOOKBOOK
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase text-[#121110] font-sans">
            Signature Residences in Chennai
          </h2>
          <p className="text-sm text-[#66615B] mt-3 leading-relaxed font-medium">
            Explore turnkey architectural transformations designed by Ranjith Parameswaran across Chennaiâ€™s most prestigious enclaves.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-[#121110] via-[#C8A265] to-[#A85A32] mx-auto mt-4 rounded-full" />
        </div>

        {/* INTERACTIVE FILTER PILLS */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-12">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeFilter === tab.id
                  ? "bg-[#121110] text-white shadow-md scale-105 ring-1 ring-[#121110]"
                  : "bg-white text-[#66615B] border border-[#EAE7E1] hover:text-[#121110] hover:border-[#121110]/30 shadow-xs"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* MAGAZINE PORTFOLIO MASONRY GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((proj) => {
            const isSaved = savedItems[proj.id];
            return (
              <div
                key={proj.id}
                onClick={() => onSelectProject(proj.title)}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-[#EAE7E1] hover:border-[#A85A32]/40 cursor-pointer flex flex-col justify-between"
              >
                {/* Image Container */}
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-neutral-900">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                  {/* Top Tag & Save Button */}
                  <div className="absolute top-4 inset-x-4 z-20 flex items-center justify-between">
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-[#121110] bg-white/95 backdrop-blur-md px-3 py-1 rounded-full border border-[#EAE7E1] shadow-xs">
                      {proj.tag}
                    </span>

                    <button
                      onClick={(e) => toggleSave(e, proj.id, proj.title)}
                      className="flex items-center gap-1 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[#121110] hover:scale-105 transition-all border border-[#EAE7E1] shadow-xs cursor-pointer"
                      title="Save to Lookbook"
                    >
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[#66615B]">
                        SAVE
                      </span>
                      <Heart
                        className={`w-3.5 h-3.5 transition-colors ${
                          isSaved ? "fill-[#A85A32] text-[#A85A32] animate-pulse" : "text-[#121110]"
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Bottom Content Card */}
                <div className="p-6 bg-white text-[#121110] space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-[#A85A32] font-semibold">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{proj.location}</span>
                    </span>
                    <span className="font-mono text-[#66615B]">{proj.sqft}</span>
                  </div>

                  <h3 className="text-xl font-black uppercase tracking-tight group-hover:text-[#A85A32] transition-colors leading-tight">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-[#66615B] line-clamp-1 font-medium">
                    {proj.specs}
                  </p>

                  <div className="pt-3 border-t border-[#EAE7E1] flex items-center justify-between text-xs font-bold text-[#121110] group-hover:text-[#A85A32]">
                    <span className="tracking-wider uppercase text-[11px]">Explore Spatial Details</span>
                    <ArrowRight className="w-4 h-4 text-[#A85A32] transform group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

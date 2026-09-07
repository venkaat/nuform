"use client";

import React, { useState } from "react";
import { Heart, Sparkles, ArrowRight, MapPin, Layers } from "lucide-react";

interface CuratedPortfolioProps {
  onSelectProject: (projectName: string) => void;
  onShowToast: (message: string) => void;
}

const PORTFOLIO_PROJECTS = [
  {
    id: "proj-1",
    title: "The Boat Club Penthouse",
    filter: "living",
    category: "Living Suite Sanctuary",
    location: "Boat Club Road, Chennai",
    image: "/images/luxury_living_suite.jpg",
    specs: "Calacatta Gold Sintered · Fluted Oak",
    sqft: "4,200 sq.ft",
    tag: "FEATURED PENTHOUSE",
  },
  {
    id: "proj-2",
    title: "Monolithic Kitchen Pavilion",
    filter: "kitchens",
    category: "Gourmet Culinary Suite",
    location: "Anna Nagar, Chennai",
    image: "/images/luxury_kitchen_suite.jpg",
    specs: "Seamless Quartz Waterfall · Blum Servo",
    sqft: "1,800 sq.ft",
    tag: "MODULAR KITCHEN",
  },
  {
    id: "proj-3",
    title: "The Poes Garden Master Suite",
    filter: "bedrooms",
    category: "Master Bedroom Sanctuary",
    location: "Poes Garden, Chennai",
    image: "/images/luxury_master_bedroom.jpg",
    specs: "Curved Fluted Oak · Bronze Glass Walk-In",
    sqft: "1,200 sq.ft",
    tag: "MASTER SUITE",
  },
  {
    id: "proj-4",
    title: "ECR Beachfront Private Cinema",
    filter: "theatre",
    category: "Acoustic Cinema & Lounge",
    location: "East Coast Road, Chennai",
    image: "/images/luxury_home_theatre.jpg",
    specs: "Dolby Atmos · Starlight Fiber Optics",
    sqft: "850 sq.ft",
    tag: "SMART THEATRE",
  },
  {
    id: "proj-5",
    title: "Harrington Road Executive Residence",
    filter: "living",
    category: "Full Residence Turnkey",
    location: "Chetpet, Chennai",
    image: "/images/hero_living_room.jpg",
    specs: "Solid Teak Woodwork · Ambient Cove",
    sqft: "3,100 sq.ft",
    tag: "RESIDENTIAL",
  },
  {
    id: "proj-6",
    title: "Bespoke Culinary Island Suite",
    filter: "kitchens",
    category: "Acrylic & Quartz Kitchen",
    location: "Adyar, Chennai",
    image: "/images/cat_kitchen.jpg",
    specs: "Anti-Fingerprint Acrylic · Blum Hardware",
    sqft: "650 sq.ft",
    tag: "MODULAR KITCHEN",
  },
];

const FILTER_TABS = [
  { id: "all", label: "All Curations" },
  { id: "living", label: "Living Suites" },
  { id: "kitchens", label: "Culinary Kitchens" },
  { id: "bedrooms", label: "Master Bedrooms" },
  { id: "theatre", label: "Acoustic Cinemas" },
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
            Explore turnkey architectural transformations designed by Ranjith Parameswaran across Chennai’s most prestigious enclaves.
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

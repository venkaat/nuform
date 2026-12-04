"use client";

import React, { useState } from "react";
import { Heart, Sparkles, ArrowRight } from "lucide-react";

interface CategoryGridProps {
  onSelectCategory: (categoryName: string) => void;
  onShowToast: (message: string) => void;
}

const CATEGORIES = [
  {
    id: "kitchens",
    title: "CULINARY KITCHENS",
    filter: "kitchens",
    image: "/images/cat_kitchen.webp",
    hasSaveBadge: false,
    itemCount: "42 Designs Available",
    tag: "ERGONOMIC & ACRYLIC",
  },
  {
    id: "bathrooms",
    title: "SPA BATHROOMS",
    filter: "bathrooms",
    image: "/images/cat_bathroom.webp",
    hasSaveBadge: false,
    itemCount: "28 Spa Suites",
    tag: "CONCEALED LUXURY",
  },
  {
    id: "workspaces",
    title: "EXECUTIVE SUITES",
    filter: "workspaces",
    image: "/images/cat_workspace.webp",
    hasSaveBadge: true,
    itemCount: "35 Custom Setups",
    tag: "ACOUSTIC PANELS",
  },
  {
    id: "outdoor",
    title: "BALCONY & SIT-OUT",
    filter: "outdoor",
    image: "/images/cat_outdoor.webp",
    hasSaveBadge: true,
    itemCount: "19 Deck & Patio Plans",
    tag: "TEAK DECK & VINES",
  },
];

const FILTER_TABS = [
  { id: "all", label: "All Spaces" },
  { id: "kitchens", label: "Kitchens" },
  { id: "bathrooms", label: "Bathrooms" },
  { id: "workspaces", label: "Workspaces" },
  { id: "outdoor", label: "Outdoor" },
];

export default function CategoryGrid({ onSelectCategory, onShowToast }: CategoryGridProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [savedItems, setSavedItems] = useState<Record<string, boolean>>({
    workspaces: true,
    outdoor: true,
  });

  const toggleSave = (e: React.MouseEvent, catId: string, title: string) => {
    e.stopPropagation();
    setSavedItems((prev) => {
      const newState = !prev[catId];
      onShowToast(newState ? `Saved ${title} to your Wishlist!` : `Removed ${title} from Wishlist`);
      return { ...prev, [catId]: newState };
    });
  };

  const filteredCategories = activeFilter === "all"
    ? CATEGORIES
    : CATEGORIES.filter((c) => c.filter === activeFilter);

  return (
    <section id="residential" className="py-20 bg-[#F9F8F5] border-t border-[#183B30]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="text-center mb-10">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#2D5E4D] block mb-2">
            CURATED ARCHITECTURAL SPACES
          </span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight uppercase text-[#102820] font-sans">
            Explore Spaces by Category
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#102820] via-[#D4AF37] to-[#2D5E4D] mx-auto mt-3 rounded-full" />
        </div>

        {/* KUMO INTERACTIVE FILTER PILLS */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-10">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeFilter === tab.id
                  ? "bg-[#102820] text-white shadow-md shadow-[#102820]/30 scale-105"
                  : "bg-white text-[#183B30] border border-[#183B30]/20 hover:bg-[#EAF2EC] hover:border-[#2D5E4D]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 4 CATEGORY CARDS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCategories.map((cat) => {
            const isSaved = savedItems[cat.id];
            return (
              <div
                key={cat.id}
                onClick={() => onSelectCategory(cat.title)}
                className="relative group cursor-pointer overflow-hidden rounded-3xl h-[380px] bg-neutral-900 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-[#D4AF37]/20 hover:border-[#D4AF37]/60"
              >
                {/* Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${cat.image}')` }}
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1C16]/98 via-[#0A1C16]/40 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

                {/* TOP TAG & SAVE BADGE */}
                <div className="absolute top-4 inset-x-4 z-20 flex items-center justify-between">
                  <span className="text-[9px] font-extrabold uppercase tracking-widest text-[#D4AF37] bg-[#0A1C16]/85 backdrop-blur-md px-3 py-1 rounded-full border border-[#D4AF37]/30">
                    {cat.tag}
                  </span>

                  <button
                    onClick={(e) => toggleSave(e, cat.id, cat.title)}
                    className="flex items-center gap-1 bg-[#0A1C16]/85 backdrop-blur-md px-3 py-1 rounded-full text-white hover:scale-105 transition-all border border-[#D4AF37]/30 shadow-md"
                    title="Save to wishlist"
                  >
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[#EAF2EC]">
                      SAVE
                    </span>
                    <Heart
                      className={`w-3.5 h-3.5 transition-colors ${
                        isSaved ? "fill-[#9E382A] text-[#9E382A] animate-pulse" : "text-white"
                      }`}
                    />
                  </button>
                </div>

                {/* TITLE LABEL CENTERED AT BOTTOM */}
                <div className="absolute bottom-6 inset-x-5 text-left z-10">
                  <span className="text-[10px] text-[#D2E3D8] font-mono tracking-wider block mb-1">
                    {cat.itemCount}
                  </span>
                  <h3 className="text-xl font-black text-white tracking-wider uppercase font-sans drop-shadow-md group-hover:text-[#D4AF37] transition-colors flex items-center justify-between">
                    <span>{cat.title}</span>
                    <ArrowRight className="w-4 h-4 text-[#D4AF37] transform group-hover:translate-x-1.5 transition-transform" />
                  </h3>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}


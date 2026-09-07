"use client";

import React from "react";

interface CategoryQuickBarProps {
  onSelectCategory: (categoryName: string) => void;
}

export const QUICK_CATEGORIES = [
  {
    id: "interior",
    title: "Interior",
    subtitle: "Living, Bedroom & Furniture",
    icon: (
      <svg className="w-12 h-12 sm:w-14 sm:h-14 stroke-current fill-none stroke-[1.5]" viewBox="0 0 24 24">
        {/* Sofa / Armchair & Floor Lamp */}
        <path d="M4 11h16M4 11a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2" />
        <path d="M6 11V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4M4 19v2M20 19v2M8 15h8" />
      </svg>
    ),
  },
  {
    id: "exterior",
    title: "Exterior",
    subtitle: "Facades & Landscaping",
    icon: (
      <svg className="w-12 h-12 sm:w-14 sm:h-14 stroke-current fill-none stroke-[1.5]" viewBox="0 0 24 24">
        {/* Modern Villa Facade */}
        <path d="M2 22h20M5 22V6l7-4 7 4v16M9 9h2M13 9h2M9 13h2M13 13h2M9 17h2M13 17h2" />
        <path d="M12 22v-4h4v4" />
      </svg>
    ),
  },
  {
    id: "curtains",
    title: "Curtains",
    subtitle: "Blinds & Drapes",
    icon: (
      <svg className="w-12 h-12 sm:w-14 sm:h-14 stroke-current fill-none stroke-[1.5]" viewBox="0 0 24 24">
        {/* Double Drapery Curtains */}
        <path d="M2 3h20M4 3v18M20 3v18" />
        <path d="M4 3c2 2 4 2 6 0s4-2 6 0 4 2 4 0" />
        <path d="M4 21c2-2 4-2 6 0s4 2 6 0 4-2 4 0" />
        <path d="M10 3v18M14 3v18" />
      </svg>
    ),
  },
  {
    id: "name-boards",
    title: "Name Boards",
    subtitle: "3D Acrylic & LED Signage",
    icon: (
      <svg className="w-12 h-12 sm:w-14 sm:h-14 stroke-current fill-none stroke-[1.5]" viewBox="0 0 24 24">
        {/* Hanging Name Signboard */}
        <rect x="3" y="7" width="18" height="12" rx="3" />
        <path d="M7 3v4M17 3v4M7 11h10M7 15h6" />
      </svg>
    ),
  },
  {
    id: "modular-kitchen",
    title: "Modular Kitchen",
    subtitle: "Ergonomic Countertops",
    icon: (
      <svg className="w-12 h-12 sm:w-14 sm:h-14 stroke-current fill-none stroke-[1.5]" viewBox="0 0 24 24">
        {/* Kitchen Cabinet & Hood */}
        <path d="M3 4h18v4H3zM4 8v13h16V8M8 12h8M8 16h4M12 12v4" />
      </svg>
    ),
  },
  {
    id: "smart-automation",
    title: "Smart Automation",
    subtitle: "Lighting & Cinema",
    icon: (
      <svg className="w-12 h-12 sm:w-14 sm:h-14 stroke-current fill-none stroke-[1.5]" viewBox="0 0 24 24">
        {/* Smart Lightbulb & Automation Hub */}
        <path d="M12 2a6 6 0 0 0-6 6c0 2.2 1.2 4.1 3 5.2V16a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-2.8c1.8-1.1 3-3 3-5.2a6 6 0 0 0-6-6zM10 20h4M9 22h6" />
      </svg>
    ),
  },
];

export default function CategoryQuickBar({ onSelectCategory }: CategoryQuickBarProps) {
  return (
    <div id="materials" className="relative z-30 w-full -mt-10 sm:-mt-12 md:-mt-14 mb-20 pointer-events-auto">
      {/* Full Width Luxury Bar with Deep Matcha & Gold Theme */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-full bg-[#0A1C16]/95 backdrop-blur-3xl border border-[#D4AF37]/25 rounded-3xl shadow-[0_25px_60px_rgba(10,28,22,0.9)] p-6 sm:p-8 relative overflow-hidden">
          
          {/* Subtle Top Indicator */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pb-6 border-b border-[#183B30] mb-6 text-center sm:text-left">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#D4AF37] uppercase block">
                CRAFT DISCIPLINES
              </span>
              <h3 className="text-lg font-bold text-white uppercase tracking-tight">
                Architectural & Interior Specializations
              </h3>
            </div>
            <span className="text-xs text-[#D2E3D8]/70 font-medium">
              Bespoke Chennai Residential & Commercial
            </span>
          </div>

          {/* 6 Category Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
            {QUICK_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.title)}
                className="flex flex-col items-center justify-center p-4 sm:p-5 rounded-2xl bg-[#102820]/70 hover:bg-[#183B30]/80 border border-[#D4AF37]/15 hover:border-[#D4AF37]/60 transition-all duration-300 group cursor-pointer hover:-translate-y-1.5 hover:shadow-[0_15px_30px_rgba(10,28,22,0.7)] relative overflow-hidden text-center"
              >
                {/* Subtle Hover Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#2D5E4D]/20 via-transparent to-[#D4AF37]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Prominent Large Icon Badge */}
                <div className="p-3 rounded-2xl bg-[#0A1C16] border border-[#D4AF37]/20 text-[#629E85] group-hover:bg-[#183B30] group-hover:text-[#EAF2EC] flex items-center justify-center transition-all duration-300 mb-3 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.2)] shrink-0">
                  {cat.icon}
                </div>

                {/* Bold Category Title */}
                <span className="text-white font-extrabold text-xs sm:text-sm tracking-wider group-hover:text-[#D4AF37] transition-colors uppercase">
                  {cat.title}
                </span>

                {/* Concise Subtitle / Description */}
                <span className="text-[10px] text-[#D2E3D8]/60 group-hover:text-[#EAF2EC] mt-1 font-medium line-clamp-1">
                  {cat.subtitle}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

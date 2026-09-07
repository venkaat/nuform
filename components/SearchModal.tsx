"use client";

import React, { useState } from "react";
import { Search, X, ArrowRight, Sparkles } from "lucide-react";
import { CLIENT_SERVICES } from "@/lib/servicesData";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectService: (serviceName: string) => void;
}

export default function SearchModal({ isOpen, onClose, onSelectService }: SearchModalProps) {
  const [query, setQuery] = useState("");

  if (!isOpen) return null;

  const filteredServices = CLIENT_SERVICES.filter(
    (s) =>
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.shortDesc.toLowerCase().includes(query.toLowerCase()) ||
      s.fullDesc.toLowerCase().includes(query.toLowerCase()) ||
      s.categoryLabel.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 relative shadow-2xl border border-[#EAE7E1] overflow-hidden text-[#121110]">
        
        {/* INPUT HEADER */}
        <div className="relative flex items-center border-b border-[#EAE7E1] pb-4">
          <Search className="w-6 h-6 text-[#A85A32] mr-3 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search interior, exterior, blinds (e.g. Modular Kitchen, ACP Cladding, Home Theatre)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full text-base font-bold text-[#121110] bg-transparent focus:outline-none placeholder-[#66615B]/60"
          />
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-[#121110] rounded-full hover:bg-gray-100 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* RESULTS */}
        <div className="mt-4 max-h-96 overflow-y-auto divide-y divide-[#EAE7E1] pr-1">
          {filteredServices.length > 0 ? (
            filteredServices.map((service) => (
              <div
                key={service.id}
                onClick={() => {
                  onSelectService(service.title);
                  onClose();
                }}
                className="py-3.5 px-3 hover:bg-[#FAFAF8] rounded-2xl cursor-pointer transition-colors flex items-center justify-between group"
              >
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[9px] font-extrabold text-[#121110] uppercase tracking-wider bg-[#FAFAF8] border border-[#EAE7E1] px-2 py-0.5 rounded">
                      {service.categoryLabel}
                    </span>
                    <span className="text-[9px] font-bold text-[#A85A32] uppercase">
                      {service.tag}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-[#121110] group-hover:text-[#A85A32] transition-colors">
                    {service.title}
                  </h4>
                  <p className="text-[11px] text-[#66615B] mt-0.5">{service.shortDesc}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#A85A32] group-hover:translate-x-1 transition-all shrink-0 ml-3" />
              </div>
            ))
          ) : (
            <div className="py-8 text-center text-xs text-[#66615B]">
              No matching architectural services found for "{query}".
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Maximize2,
  Minimize2,
  Layers,
  ChefHat,
  Film,
  Building2
} from "lucide-react";

interface CinematicHeroProps {
  onOpenConsultation: (serviceOrDesigner?: string) => void;
  onHeroLoaded?: () => void;
}

interface DisciplineFeature {
  id: string;
  title: string;
  tag: string;
  desc: string;
  href: string;
  icon: React.ElementType;
}

const DISCIPLINE_HIGHLIGHTS: DisciplineFeature[] = [
  {
    id: "interior",
    title: "Monolithic Kitchen & Living",
    tag: "INTERIOR WORKS",
    desc: "German Blum Servo-Drive cabinetry, Italian Calacatta quartz islands & solid teak acoustic woodwork.",
    href: "/modular-kitchen",
    icon: ChefHat,
  },
  {
    id: "theatre",
    title: "Dolby Atmos Acoustic Cinema",
    tag: "SMART THEATRES",
    desc: "Calibrated micro-grooved acoustic louvers, starlight fiber ceilings & motorized nappa recliners.",
    href: "/soundproofing-studio",
    icon: Film,
  },
  {
    id: "exterior",
    title: "ACP Facades & Motorized Blinds",
    tag: "EXTERIOR & SHADES",
    desc: "PVDF facade cladding, structural glazing & Somfy motorized blackout architectural drapery.",
    href: "/acp-cladding",
    icon: Layers,
  },
];

export default function CinematicHero({ onOpenConsultation, onHeroLoaded }: CinematicHeroProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [isCinemaMode, setIsCinemaMode] = useState(false);
  const [activeHighlightIndex, setActiveHighlightIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  // Trigger fast-load callback
  useEffect(() => {
    if (onHeroLoaded) {
      onHeroLoaded();
    }
  }, [onHeroLoaded]);

  // Ensure autoplay on mount
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        if (videoRef.current) {
          videoRef.current.muted = true;
          videoRef.current.play().catch(() => {});
        }
      });
    }
  }, []);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const newMutedState = !isMuted;
    videoRef.current.muted = newMutedState;
    setIsMuted(newMutedState);
  };

  const handleVideoCanPlay = () => {
    setIsVideoLoaded(true);
  };

  const currentHighlight = DISCIPLINE_HIGHLIGHTS[activeHighlightIndex];

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative w-full min-h-[88vh] lg:min-h-[92vh] bg-[#FAFAF8] text-[#121110] overflow-hidden flex flex-col justify-between pt-12 sm:pt-16 pb-8"
    >
      {/* AMBIENT BACKGROUND GLOWS */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#C8A265]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-[#A85A32]/8 rounded-full blur-3xl pointer-events-none" />

      {/* MAIN HERO GRID: EDITORIAL ON LEFT, PROMINENT 4K VIDEO STAGE ON RIGHT */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* LEFT COLUMN: CRISP ARCHITECTURAL EDITORIAL */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Main Headline & Subtitle Only */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black uppercase tracking-tight text-[#121110] font-sans leading-[1.04]">
                ARCHITECTURAL
                <br />
                <span className="bg-gradient-to-r from-[#A85A32] via-[#C8A265] to-[#121110] bg-clip-text text-transparent">
                  LIVING & FACADES
                </span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl font-semibold text-[#A85A32] tracking-wide pt-1">
                Spaces engineered around the way you live.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3.5 flex-wrap pt-2">
              <button
                onClick={() => onOpenConsultation("Hero Architectural Session")}
                className="bg-[#121110] hover:bg-[#A85A32] text-white font-extrabold text-xs sm:text-sm px-8 py-4 rounded-full transition-all duration-300 shadow-lg shadow-black/10 hover:scale-105 flex items-center gap-2 cursor-pointer border border-[#121110] uppercase tracking-wider"
              >
                <span>Book Architectural Session</span>
                <ArrowRight className="w-4 h-4 text-[#C8A265]" />
              </button>

              <Link
                href="/modular-kitchen"
                className="px-6 py-4 rounded-full bg-white hover:bg-[#F7F6F2] text-[#121110] text-xs font-bold border border-[#EAE7E1] hover:border-[#121110]/40 transition-all uppercase tracking-wider flex items-center gap-2 shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#A85A32]" />
                <span>Modular Kitchen Guide</span>
              </Link>
            </div>

          </div>

          {/* RIGHT COLUMN: PROMINENT, VIBRANT 4K VIDEO THEATER CANVAS */}
          <div className={`lg:col-span-7 transition-all duration-500 ${isCinemaMode ? "fixed inset-4 z-50 lg:inset-12 bg-black/95 p-4 rounded-3xl shadow-2xl flex flex-col justify-center" : "relative"}`}>
            
            {/* VIBRANT VIDEO CONTAINER WITH VIVID SATURATION & ZERO DIMMING */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-3xl overflow-hidden border border-[#EAE7E1] shadow-[0_20px_50px_rgba(0,0,0,0.08)] bg-black group">
              
              {/* 100% VIBRANT VIDEO */}
              <video
                ref={videoRef}
                src="/videos/hero_video.mp4"
                poster="/images/luxury_living_suite.webp"
                autoPlay
                loop
                muted={isMuted}
                playsInline
                preload="metadata"
                onCanPlay={handleVideoCanPlay}
                className="w-full h-full object-cover object-center"
                style={{
                  filter: "brightness(1.03) contrast(1.06) saturate(1.15)",
                  willChange: "transform, opacity",
                }}
              />

              {/* TOP FLOATING LIVE 4K BADGE */}
              <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
                <div className="bg-[#121110]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 flex items-center gap-2 text-[10px] font-black text-[#C8A265] uppercase tracking-wider shadow-lg">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                  <span>4K WALKTHROUGH REEL</span>
                </div>

                <div className="bg-[#121110]/90 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 text-[10px] font-mono text-white/90 shadow-md">
                  60 FPS Â· TURNKEY
                </div>
              </div>

              {/* BOTTOM FLOATING INTERACTIVE CONTROLS BAR (ON THE VIDEO) */}
              <div className="absolute bottom-4 inset-x-4 z-20 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {/* Play / Pause Toggle */}
                  <button
                    onClick={togglePlay}
                    className="px-3.5 py-2 rounded-full bg-[#121110]/90 hover:bg-[#1C1A18] backdrop-blur-md border border-white/20 text-white transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold shadow-xl hover:scale-105"
                    title={isPlaying ? "Pause Video" : "Play Video"}
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5 text-[#C8A265]" /> : <Play className="w-3.5 h-3.5 text-[#C8A265]" />}
                    <span className="text-[10px] uppercase font-mono">{isPlaying ? "PAUSE" : "PLAY"}</span>
                  </button>

                  {/* Sound Toggle (Mute / Unmute) */}
                  <button
                    onClick={toggleMute}
                    className="px-3.5 py-2 rounded-full bg-[#121110]/90 hover:bg-[#1C1A18] backdrop-blur-md border border-white/20 text-white transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold shadow-xl hover:scale-105"
                    title={isMuted ? "Unmute Audio" : "Mute Audio"}
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5 text-[#C8A265]" /> : <Volume2 className="w-3.5 h-3.5 text-[#C8A265]" />}
                    <span className="text-[10px] uppercase font-mono">{isMuted ? "UNMUTE" : "MUTED"}</span>
                  </button>
                </div>

                {/* Cinema Mode Toggle */}
                <button
                  onClick={() => setIsCinemaMode(!isCinemaMode)}
                  className="px-3.5 py-2 rounded-full bg-[#121110]/90 hover:bg-[#1C1A18] backdrop-blur-md border border-white/30 text-white transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold shadow-xl hover:scale-105"
                  title={isCinemaMode ? "Exit Cinema Mode" : "Expand Cinema View"}
                >
                  {isCinemaMode ? <Minimize2 className="w-3.5 h-3.5 text-[#C8A265]" /> : <Maximize2 className="w-3.5 h-3.5 text-[#C8A265]" />}
                  <span className="text-[10px] uppercase font-mono">{isCinemaMode ? "CLOSE" : "EXPAND"}</span>
                </button>
              </div>

            </div>

            {/* DISCIPLINE PILL STRIP BENEATH VIDEO */}
            {!isCinemaMode && (
              <div className="grid grid-cols-3 gap-2.5 mt-3">
                {DISCIPLINE_HIGHLIGHTS.map((item, idx) => {
                  const Icon = item.icon;
                  const isSelected = activeHighlightIndex === idx;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onMouseEnter={() => setActiveHighlightIndex(idx)}
                      className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center gap-2 text-left ${
                        isSelected
                          ? "bg-white border-[#A85A32] text-[#121110] shadow-md ring-1 ring-[#A85A32]"
                          : "bg-white border-[#EAE7E1] text-[#5C5852] hover:border-[#C8A265]/60 hover:shadow-xs"
                      }`}
                    >
                      <div className="w-8 h-8 rounded-xl bg-[#F7F6F2] border border-[#EAE7E1] flex items-center justify-center text-[#A85A32] shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="overflow-hidden">
                        <span className="text-[9px] font-extrabold uppercase text-[#A85A32] block truncate">
                          {item.tag}
                        </span>
                        <span className="text-[11px] font-bold text-[#121110] block truncate">
                          {item.title}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}

          </div>

        </div>
      </div>

      {/* BOTTOM PARTNER BRANDS SHOWCASE */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full border-t border-[#EAE7E1] pt-7 mt-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A85A32] block mb-1">
              Specified Architectural Partners
            </span>
            <h3 className="font-serif text-xl sm:text-2xl text-[#121110] tracking-tight">
              Brands We Work With
            </h3>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7A746C]">
            OEM Certified Hardware, Glass &amp; Cladding
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
          {[
            {
              id: "blum",
              name: "blum",
              category: "Austrian Kitchen Hardware",
              accent: "group-hover:text-[#F26522]",
              wordmarkClass: "font-sans font-black lowercase tracking-tight text-2xl",
              mark: (
                <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
                  <rect x="3" y="3" width="30" height="30" rx="6" className="stroke-current" strokeWidth="2.2" />
                  <path d="M12 10v16M12 18c0-3 2.5-5 5.5-5s5.5 2 5.5 5-2.5 5-5.5 5H12" className="stroke-current" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ),
            },
            {
              id: "hettich",
              name: "Hettich",
              category: "German Tandem & Hinges",
              accent: "group-hover:text-[#D71920]",
              wordmarkClass: "font-sans font-extrabold tracking-tight text-xl",
              mark: (
                <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
                  <path d="M6 7h7v9h10V7h7v22h-7v-7H13v7H6V7z" className="fill-current opacity-90" />
                </svg>
              ),
            },
            {
              id: "saint-gobain",
              name: "SAINT-GOBAIN",
              category: "Toughened & Acoustic Glass",
              accent: "group-hover:text-[#005EB8]",
              wordmarkClass: "font-sans font-extrabold tracking-[0.06em] text-[13px] sm:text-sm",
              mark: (
                <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
                  <path d="M5 27h26M8 27v-7a4 4 0 0 1 8 0v7M16 27V14a4 4 0 0 1 8 0v13M24 27v-9a3 3 0 0 1 6 0v9" className="stroke-current" strokeWidth="2.1" strokeLinecap="round" />
                  <path d="M10 12c3-5 13-5 16 0" className="stroke-current" strokeWidth="2" strokeLinecap="round" />
                </svg>
              ),
            },
            {
              id: "gyproc",
              name: "Gyproc",
              category: "False Ceiling & Drywall",
              accent: "group-hover:text-[#0072CE]",
              wordmarkClass: "font-sans font-extrabold tracking-tight text-lg",
              mark: (
                <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
                  <path d="M6 12l12-6 12 6-12 6-12-6z" className="stroke-current" strokeWidth="2.1" strokeLinejoin="round" />
                  <path d="M6 19l12 6 12-6M6 25l12 6 12-6" className="stroke-current" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ),
            },
            {
              id: "hafele",
              name: "HÃ„FELE",
              category: "Sliding Systems & Lighting",
              accent: "group-hover:text-[#C8102E]",
              wordmarkClass: "font-sans font-black tracking-[0.12em] text-base",
              mark: (
                <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
                  <rect x="4" y="8" width="28" height="20" rx="3" className="stroke-current" strokeWidth="2.1" />
                  <path d="M12 13v10M24 13v10M12 18h12" className="stroke-current" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
              ),
            },
            {
              id: "centuryply",
              name: "CENTURYPLY",
              category: "IS:710 BWP Marine Ply",
              accent: "group-hover:text-[#B31B1B]",
              wordmarkClass: "font-sans font-black tracking-[0.06em] text-[13px] sm:text-sm",
              mark: (
                <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
                  <circle cx="18" cy="18" r="13" className="stroke-current" strokeWidth="2.1" />
                  <path d="M12 14h12M10 18h16M12 22h12" className="stroke-current" strokeWidth="2.1" strokeLinecap="round" />
                </svg>
              ),
            },
            {
              id: "alucobond",
              name: "ALUCOBOND",
              category: "PVDF Exterior ACP Cladding",
              accent: "group-hover:text-[#1D4E89]",
              wordmarkClass: "font-sans font-black tracking-[0.08em] text-[13px] sm:text-sm",
              mark: (
                <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
                  <path d="M18 5L30 28H6L18 5z" className="stroke-current" strokeWidth="2.1" strokeLinejoin="round" />
                  <path d="M18 14l5 10H13l5-10z" className="fill-current opacity-85" />
                </svg>
              ),
            },
            {
              id: "rehau",
              name: "REHAU",
              category: "uPVC & Edgeband Profiles",
              accent: "group-hover:text-[#00843D]",
              wordmarkClass: "font-sans font-black tracking-[0.14em] text-base",
              mark: (
                <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
                  <rect x="6" y="7" width="24" height="22" rx="4" className="stroke-current" strokeWidth="2.1" />
                  <path d="M14 7v22M22 7v22M6 18h24" className="stroke-current" strokeWidth="1.8" />
                </svg>
              ),
            },
          ].map((brand) => (
            <div
              key={brand.id}
              className="group flex items-center gap-3.5 px-4 py-3.5 bg-white hover:bg-[#FAFAF8] border border-[#EAE7E1] hover:border-[#C8A265]/70 rounded-2xl shadow-xs hover:shadow-md transition-all duration-300"
            >
              <div className={`text-[#2A2622] transition-colors duration-300 ${brand.accent}`}>
                {brand.mark}
              </div>
              <div className="min-w-0">
                <span
                  className={`block text-[#121110] transition-colors duration-300 leading-none mb-1 truncate ${brand.wordmarkClass} ${brand.accent}`}
                >
                  {brand.name}
                </span>
                <span className="text-[10px] text-[#7A746C] font-mono uppercase tracking-wider block truncate">
                  {brand.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}

"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Sparkles,
  ShieldCheck,
  Award,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Clock,
  Home,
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
                poster="/images/luxury_living_suite.jpg"
                autoPlay
                loop
                muted={isMuted}
                playsInline
                preload="auto"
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
                  60 FPS · TURNKEY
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

      {/* BOTTOM STUDIO METRICS BAR */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full border-t border-[#EAE7E1] pt-6 mt-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3 p-3 bg-white border border-[#EAE7E1] rounded-2xl shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#F7F6F2] border border-[#EAE7E1] flex items-center justify-center text-[#A85A32] shrink-0">
              <Home className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-black text-[#121110] font-mono block">150+</span>
              <span className="text-[10px] text-[#6E6A63] uppercase tracking-wider font-semibold">
                Turnkey Homes in Chennai
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-white border border-[#EAE7E1] rounded-2xl shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#F7F6F2] border border-[#EAE7E1] flex items-center justify-center text-[#A85A32] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-black text-[#121110] font-mono block">10-Year</span>
              <span className="text-[10px] text-[#6E6A63] uppercase tracking-wider font-semibold">
                Factory Joinery Warranty
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-white border border-[#EAE7E1] rounded-2xl shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#F7F6F2] border border-[#EAE7E1] flex items-center justify-center text-[#A85A32] shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-black text-[#121110] font-mono block">45 Days</span>
              <span className="text-[10px] text-[#6E6A63] uppercase tracking-wider font-semibold">
                Precision Delivery Timeline
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-white border border-[#EAE7E1] rounded-2xl shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#F7F6F2] border border-[#EAE7E1] flex items-center justify-center text-[#A85A32] shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-black text-[#121110] font-mono block">100% In-House</span>
              <span className="text-[10px] text-[#6E6A63] uppercase tracking-wider font-semibold">
                German Machinery & Joinery
              </span>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}

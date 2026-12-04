"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChefHat,
  Lightbulb,
  Volume2,
  Building2,
  ArrowRight,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Box,
  MoveHorizontal,
} from "lucide-react";

interface FourDServiceBlockProps {
  onOpenConsultation: (serviceName?: string) => void;
}

interface ServicePhoto {
  src: string;
  caption: string;
}

interface DimensionService {
  id: string;
  dimension: string;
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  specs: string[];
  images: ServicePhoto[];
  consultationService: string;
  pageHref: string;
  icon: React.ElementType;
  accentLabel: string;
}

const FOUR_D_SERVICES: DimensionService[] = [
  {
    id: "modular-kitchen",
    dimension: "D1",
    title: "Modular Kitchen",
    subtitle: "Quartz Counters, Gola Profiles & Soft-Close Cabinetry",
    tag: "01 Â· CULINARY ARCHITECTURE",
    description:
      "Custom modular kitchens built with moisture-resistant marine ply, sleek Gola handleless profiles, tinted glass uppers, and seamless marble & granite countertops.",
    specs: ["Handleless Gola Finish", "Tinted Glass Uppers", "Quartz & Granite Tops"],
    images: [
      {
        src: "/images/Kitchen/IMG_20251031_125838.webp",
        caption: "Tinted Glass & Quartz Counter",
      },
      {
        src: "/images/Kitchen/IMG_20251031_130032.webp",
        caption: "Floating Oak Shelving & Marble",
      },
      {
        src: "/images/Kitchen/IMG_20251206_111724.webp",
        caption: "Matte Handleless Gola Kitchen",
      },
      {
        src: "/images/Kitchen/IMG_20251206_111726.webp",
        caption: "L-Shape Granite Culinary Suite",
      },
    ],
    consultationService: "Modular Kitchen",
    pageHref: "/modular-kitchen",
    icon: ChefHat,
    accentLabel: "FACE 0Â°",
  },
  {
    id: "false-ceiling",
    dimension: "D2",
    title: "False Ceiling",
    subtitle: "3000K Cove Gypsum, Matte Charcoal & Hanging Grids",
    tag: "02 Â· LUMINOUS VOLUMES",
    description:
      "Architectural gypsum and commercial ceiling designs engineered with continuous warm 3000K cove illumination, recessed spotlights, and custom decorative ceiling grids.",
    specs: ["3000K Recessed Cove", "Gypsum & Acoustic Grid", "Flush Architectural Spots"],
    images: [
      {
        src: "/images/Falls_ceiling/IMG_1648.webp",
        caption: "3000K Curved Cove Gypsum",
      },
      {
        src: "/images/Falls_ceiling/IMG_0020.webp",
        caption: "Commercial Greenery & Baffles",
      },
      {
        src: "/images/Falls_ceiling/IMG_20260427_112310.webp",
        caption: "Charcoal Matte Recessed Ceiling",
      },
    ],
    consultationService: "False Ceiling & Lighting Designs",
    pageHref: "/false-ceiling",
    icon: Lightbulb,
    accentLabel: "FACE 90Â°",
  },
  {
    id: "soundproofing",
    dimension: "D3",
    title: "Soundproofing",
    subtitle: "Acoustic PET Felt Walls, Studio Booths & Isolation Doors",
    tag: "03 Â· ACOUSTIC SILENCE",
    description:
      "High-density acoustic felt panelling, geometric sound absorption arrays, treated ceilings, and sealed acoustic doors crafted for vocal studios and serene interiors.",
    specs: ["Acoustic PET Felt Panels", "Treated Acoustic Ceiling", "Sealed Soundproof Doors"],
    images: [
      {
        src: "/images/Soundproofing/IMG_2794.webp",
        caption: "Checkerboard Acoustic Felt Room",
      },
      {
        src: "/images/Soundproofing/IMG_1511.webp",
        caption: "Vocal & Podcast Studio Booth",
      },
      {
        src: "/images/Soundproofing/IMG_1513.webp",
        caption: "Acoustic Door & Panel Isolation",
      },
    ],
    consultationService: "Soundproofing & Acoustic Isolation",
    pageHref: "/soundproofing-studio",
    icon: Volume2,
    accentLabel: "FACE 180Â°",
  },
  {
    id: "acp-cladding",
    dimension: "D4",
    title: "ACP Cladding",
    subtitle: "Weatherproof Exterior Facades, Glazing & 3D Signage",
    tag: "04 Â· EXTERIOR ENVELOPE",
    description:
      "Precision Aluminium Composite Panel storefront cladding paired with structural toughened glass entrances and backlit 3D acrylic channel lettering.",
    specs: ["Weatherproof ACP Panels", "3D Backlit Channel Signs", "Toughened Glass Front"],
    images: [
      {
        src: "/images/acp_cladding/IMG_2804.webp",
        caption: "Mitham Cafe Red ACP Facade",
      },
      {
        src: "/images/acp_cladding/IMG_2802.webp",
        caption: "Structural Glass & ACP Front",
      },
      {
        src: "/images/acp_cladding/IMG_20260419_070131.webp",
        caption: "Igloo Cold Stone ACP Elevation",
      },
    ],
    consultationService: "ACP Cladding",
    pageHref: "/acp-cladding",
    icon: Building2,
    accentLabel: "FACE 270Â°",
  },
];

export default function FourDServiceBlock({
  onOpenConsultation,
}: FourDServiceBlockProps) {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const [photoIndices, setPhotoIndices] = useState<number[]>([0, 0, 0, 0]);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const innerBlockRef = useRef<HTMLDivElement>(null);
  const outerCageRef = useRef<HTMLDivElement>(null);
  const angleReadoutRef = useRef<HTMLSpanElement>(null);

  const angleYRef = useRef(-18);
  const tiltXRef = useRef(-6);
  const targetAngleRef = useRef<number | null>(null);
  const activeIndexRef = useRef(0);
  const timeRef = useRef(0);
  const pointerStartRef = useRef<{ x: number; y: number; angleY: number; tiltX: number } | null>(null);
  const hoverOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const prefersReducedMotionRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefersReducedMotionRef.current = mediaQuery.matches;
    const handleChange = (e: MediaQueryListEvent) => {
      prefersReducedMotionRef.current = e.matches;
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  // Slowly cycle project photos inside each 4D face when auto-orbiting
  useEffect(() => {
    if (isPaused || isHovered || isDragging) return;
    const interval = setInterval(() => {
      if (prefersReducedMotionRef.current) return;
      setPhotoIndices((prev) =>
        prev.map((val, i) => (val + 1) % FOUR_D_SERVICES[i].images.length)
      );
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused, isHovered, isDragging]);

  const selectServicePhoto = useCallback((faceIndex: number, photoIndex: number) => {
    setPhotoIndices((prev) => {
      const next = [...prev];
      next[faceIndex] = photoIndex;
      return next;
    });
  }, []);

  const rotateToFace = useCallback((index: number) => {
    const wrappedIndex = ((index % 4) + 4) % 4;
    const base = -wrappedIndex * 90;
    const current = angleYRef.current;
    const diff = ((((base - current) % 360) + 540) % 360) - 180;
    targetAngleRef.current = current + diff;
    activeIndexRef.current = wrappedIndex;
    setActiveIndex(wrappedIndex);
  }, []);

  useEffect(() => {
    let animationFrameId: number;
    let lastTimestamp = performance.now();

    const animate = (now: number) => {
      const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;
      timeRef.current += dt;

      if (targetAngleRef.current !== null) {
        const diff = targetAngleRef.current - angleYRef.current;
        if (Math.abs(diff) < 0.15) {
          angleYRef.current = targetAngleRef.current;
          targetAngleRef.current = null;
        } else {
          angleYRef.current += diff * Math.min(1, dt * 7.5);
        }
      } else if (!isPaused && !isHovered && !isDragging && !prefersReducedMotionRef.current) {
        // Slow continuous architectural orbit (~8.5 deg/s => ~42s per 360Â°)
        angleYRef.current -= dt * 8.5;
      }

      const harmonicX = prefersReducedMotionRef.current
        ? -6
        : -6 + Math.sin(timeRef.current * 0.75) * 4.5;
      const harmonicZ = prefersReducedMotionRef.current
        ? 0
        : Math.cos(timeRef.current * 0.5) * 2.2;

      const finalTiltX = isDragging
        ? tiltXRef.current
        : harmonicX + hoverOffsetRef.current.y;
      const finalAngleY = angleYRef.current + hoverOffsetRef.current.x;

      if (innerBlockRef.current) {
        innerBlockRef.current.style.transform = `rotateX(${finalTiltX.toFixed(2)}deg) rotateY(${finalAngleY.toFixed(2)}deg) rotateZ(${harmonicZ.toFixed(2)}deg)`;
      }

      if (outerCageRef.current) {
        const cageY = finalAngleY * 0.72 + 24 + timeRef.current * 3.2;
        const cageX = -finalTiltX * 1.15 + 14;
        const cageZ = prefersReducedMotionRef.current
          ? 8
          : Math.sin(timeRef.current * 0.45) * 8;
        outerCageRef.current.style.transform = `rotateX(${cageX.toFixed(2)}deg) rotateY(${cageY.toFixed(2)}deg) rotateZ(${cageZ.toFixed(2)}deg)`;
      }

      const normalized = (((-angleYRef.current % 360) + 360) % 360);
      if (angleReadoutRef.current) {
        angleReadoutRef.current.textContent = `${Math.round(normalized).toString().padStart(3, "0")}Â°`;
      }

      if (targetAngleRef.current === null) {
        const computedIndex = Math.round(normalized / 90) % 4;
        if (computedIndex !== activeIndexRef.current) {
          activeIndexRef.current = computedIndex;
          setActiveIndex(computedIndex);
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused, isHovered, isDragging]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    targetAngleRef.current = null;
    setIsDragging(true);
    pointerStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      angleY: angleYRef.current,
      tiltX: tiltXRef.current,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging && pointerStartRef.current) {
      const dx = e.clientX - pointerStartRef.current.x;
      const dy = e.clientY - pointerStartRef.current.y;
      angleYRef.current = pointerStartRef.current.angleY + dx * 0.45;
      tiltXRef.current = Math.max(-22, Math.min(16, pointerStartRef.current.tiltX - dy * 0.25));
      return;
    }

    if (stageRef.current && isHovered) {
      const rect = stageRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      hoverOffsetRef.current = {
        x: nx * 12,
        y: -ny * 10,
      };
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      const start = pointerStartRef.current;
      const moved = start
        ? Math.hypot(e.clientX - start.x, e.clientY - start.y)
        : 999;
      setIsDragging(false);
      pointerStartRef.current = null;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      if (moved < 6) {
        const faceEl = (e.target as HTMLElement).closest("[data-face-href]");
        const faceHref = faceEl?.getAttribute("data-face-href");
        if (faceHref) {
          router.push(faceHref);
        }
      }
    }
  };

  const activeService = FOUR_D_SERVICES[activeIndex];
  const activePhotoIndex = photoIndices[activeIndex] ?? 0;
  const activePhoto = activeService.images[activePhotoIndex] ?? activeService.images[0];

  return (
    <section
      id="four-d-showcase"
      className="relative w-full bg-[#FAFAF8] text-[#121110] pt-24 sm:pt-28 pb-8 sm:pb-10 border-b border-[#EAE7E1] overflow-hidden"
    >
      {/* FULL-WIDTH EDGE-TO-EDGE 4D ARCHITECTURAL STAGE */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          hoverOffsetRef.current = { x: 0, y: 0 };
        }}
        className={`relative w-full h-[520px] sm:h-[600px] lg:h-[660px] bg-gradient-to-b from-[#171513] via-[#121110] to-[#1D1A17] border-y border-[#2E2924] shadow-[0_25px_65px_rgba(18,17,16,0.18)] flex items-center justify-center overflow-hidden select-none touch-pan-y ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{
          perspective: "1600px",
          ["--block-w" as string]: "clamp(235px, 31vw, 370px)",
          ["--block-h" as string]: "clamp(295px, 38vw, 445px)",
          ["--cage-size" as string]: "clamp(310px, 41vw, 480px)",
        }}
      >
        {/* Subtle Architectural Coordinate Grid Backdrop */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(200,162,101,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(200,162,101,0.18) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />

        {/* Warm Pedestal Radial Spotlight */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(200,162,101,0.22),rgba(168,90,50,0.08)_42%,transparent_72%)] pointer-events-none" />

        {/* TOP FULL-WIDTH TELEMETRY BAR */}
        <div className="absolute top-4 sm:top-6 inset-x-4 sm:inset-x-8 lg:inset-x-12 z-20 flex items-center justify-between gap-3 pointer-events-none">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#C8A265]">
              <Box className="w-3.5 h-3.5" />
              <span>4D Architectural Monolith</span>
            </span>
            <span className="hidden md:inline-flex px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-[10px] font-mono font-bold text-white/80 tracking-widest uppercase">
              {activeService.dimension} / 04 Â· {activeService.accentLabel}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[10px] font-semibold text-white/80">
              <MoveHorizontal className="w-3.5 h-3.5 text-[#C8A265]" />
              <span>Drag to spin Â· Hover to pause</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15">
              <span
                className={`w-2 h-2 rounded-full ${
                  isPaused || isHovered ? "bg-[#C8A265]" : "bg-[#A85A32] animate-pulse"
                }`}
              />
              <span className="uppercase tracking-wider text-[10px] font-bold text-white">
                {isDragging
                  ? "Manual Orbit"
                  : isPaused
                  ? "Paused"
                  : isHovered
                  ? "Inspect"
                  : "Slow 4D Orbit"}
              </span>
            </span>
            <span
              ref={angleReadoutRef}
              className="px-2.5 py-1.5 rounded-full bg-[#C8A265] text-[#121110] font-mono text-[10px] font-black tracking-wider"
            >
              018Â°
            </span>
          </div>
        </div>

        {/* LEFT FLOATING EDITORIAL CALLOUT (DESKTOP WIDE VIEW) */}
        <div className="hidden lg:flex absolute left-6 xl:left-12 top-1/2 -translate-y-1/2 z-20 max-w-[260px] xl:max-w-[330px] flex-col gap-2.5 pointer-events-none">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#C8A265]">
            {activeService.tag}
          </span>
          <h2 className="text-3xl xl:text-4xl font-black uppercase tracking-tight text-white leading-[1.05]">
            {activeService.title}
          </h2>
          <p className="text-xs xl:text-sm text-[#DED6C9]/85 leading-relaxed font-medium">
            {activeService.description}
          </p>

          {/* Real Site Photo Gallery Switcher for Active Dimension */}
          <div className="pt-1 pointer-events-auto">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#C8A265] mb-1.5">
              Project Shot: {activePhoto.caption}
            </div>
            <div className="flex items-center gap-2">
              {activeService.images.map((img, pIdx) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    selectServicePhoto(activeIndex, pIdx);
                  }}
                  title={img.caption}
                  className={`relative w-12 h-9 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                    activePhotoIndex === pIdx
                      ? "border-[#C8A265] ring-2 ring-[#C8A265]/40 scale-105"
                      : "border-white/20 opacity-65 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img.src}
                    alt={img.caption}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="pt-1.5 pointer-events-auto flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenConsultation(activeService.consultationService);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#A85A32] hover:bg-[#C8A265] hover:text-[#121110] text-white text-[11px] font-extrabold uppercase tracking-wider transition-all cursor-pointer shadow-lg"
            >
              <span>Book 3D Session</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <Link
              href={activeService.pageHref}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white text-[11px] font-extrabold uppercase tracking-wider transition-all"
            >
              <span>Full Guide</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C8A265]" />
            </Link>
          </div>
        </div>

        {/* RIGHT FLOATING QUICK DIMENSION RAIL (DESKTOP WIDE VIEW) */}
        <div className="hidden lg:flex absolute right-6 xl:right-12 top-1/2 -translate-y-1/2 z-20 flex-col gap-2 w-48 xl:w-60">
          {FOUR_D_SERVICES.map((service, idx) => {
            const Icon = service.icon;
            const isSelected = activeIndex === idx;
            return (
              <Link
                key={service.id}
                href={service.pageHref}
                onMouseEnter={() => rotateToFace(idx)}
                onClick={(e) => e.stopPropagation()}
                className={`w-full text-left px-3.5 py-2.5 rounded-2xl border backdrop-blur-md transition-all cursor-pointer flex items-center justify-between gap-2.5 ${
                  isSelected
                    ? "bg-white/15 border-[#C8A265] text-white shadow-lg"
                    : "bg-white/5 hover:bg-white/10 border-white/10 text-white/70 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected
                        ? "bg-[#C8A265] text-[#121110]"
                        : "bg-white/10 text-[#C8A265]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#C8A265] block">
                      {service.dimension} Â· {service.images.length} PHOTOS
                    </span>
                    <span className="text-xs font-extrabold uppercase tracking-tight block truncate">
                      {service.title}
                    </span>
                  </div>
                </div>
                {isSelected && <Sparkles className="w-3.5 h-3.5 text-[#C8A265] shrink-0" />}
              </Link>
            );
          })}
        </div>

        {/* CENTER 3D/4D SHARED PRESERVE-3D SCENE */}
        <div
          className="relative flex items-center justify-center"
          style={{
            width: "var(--block-w)",
            height: "var(--block-h)",
            transformStyle: "preserve-3d",
          }}
        >
          {/* OUTER 4D TESSERACT WIREFRAME CAGE */}
          <div
            ref={outerCageRef}
            className="pointer-events-none absolute top-1/2 left-1/2"
            style={{
              width: "var(--cage-size)",
              height: "var(--cage-size)",
              marginLeft: "calc(var(--cage-size) / -2)",
              marginTop: "calc(var(--cage-size) / -2)",
              transformStyle: "preserve-3d",
              willChange: "transform",
            }}
          >
            {[
              "rotateY(0deg) translateZ(calc(var(--cage-size) / 2))",
              "rotateY(90deg) translateZ(calc(var(--cage-size) / 2))",
              "rotateY(180deg) translateZ(calc(var(--cage-size) / 2))",
              "rotateY(270deg) translateZ(calc(var(--cage-size) / 2))",
              "rotateX(90deg) translateZ(calc(var(--cage-size) / 2))",
              "rotateX(-90deg) translateZ(calc(var(--cage-size) / 2))",
            ].map((faceTransform, idx) => (
              <div
                key={idx}
                className="absolute inset-0 border border-[#C8A265]/30 rounded-2xl"
                style={{
                  transform: faceTransform,
                  boxShadow: "inset 0 0 24px rgba(200,162,101,0.05)",
                }}
              >
                {/* Corner 4D Vertices */}
                <span className="absolute -top-1 -left-1 w-2 h-2 rounded-full bg-[#C8A265]/80 shadow-[0_0_8px_rgba(200,162,101,0.9)]" />
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#C8A265]/80 shadow-[0_0_8px_rgba(200,162,101,0.9)]" />
                <span className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full bg-[#A85A32]/80" />
                <span className="absolute -bottom-1 -right-1 w-2 h-2 rounded-full bg-[#A85A32]/80" />
              </div>
            ))}
          </div>

          {/* INNER 4-FACED ARCHITECTURAL SERVICE BLOCK */}
          <div
            ref={innerBlockRef}
            className="relative w-full h-full"
            style={{
              transformStyle: "preserve-3d",
              willChange: "transform",
            }}
          >
            {FOUR_D_SERVICES.map((service, idx) => {
              const Icon = service.icon;
              const isFront = activeIndex === idx;
              const currentFacePhotoIdx = photoIndices[idx] ?? 0;
              const facePhoto = service.images[currentFacePhotoIdx] ?? service.images[0];

              return (
                <div
                  key={service.id}
                  data-face-href={service.pageHref}
                  className="absolute inset-0 rounded-2xl overflow-hidden border border-[#C8A265]/45 bg-[#191715] shadow-2xl cursor-pointer"
                  style={{
                    transform: `rotateY(${idx * 90}deg) translateZ(calc(var(--block-w) / 2))`,
                    backfaceVisibility: "hidden",
                  }}
                >
                  <img
                    src={facePhoto.src}
                    alt={`${service.title} - ${facePhoto.caption}`}
                    draggable={false}
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-all duration-700"
                    style={{
                      filter: isFront
                        ? "brightness(1.03) contrast(1.05) saturate(1.06)"
                        : "brightness(0.88) contrast(1.04)",
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0B] via-[#0D0C0B]/35 to-black/30" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full bg-[#121110]/85 backdrop-blur-md border border-[#C8A265]/40 text-[9px] font-extrabold uppercase tracking-widest text-[#C8A265]">
                      {service.dimension} Â· {currentFacePhotoIdx + 1}/{service.images.length}
                    </span>
                    <div className="w-7 h-7 rounded-full bg-[#121110]/85 backdrop-blur-md border border-white/20 flex items-center justify-center text-[#C8A265]">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  <div className="absolute bottom-3.5 left-3.5 right-3.5">
                    <span className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#C8A265] block mb-0.5">
                      {service.tag}
                    </span>
                    <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-white leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-[11px] text-[#E6DFD3]/90 font-medium mt-0.5 line-clamp-1">
                      {facePhoto.caption}
                    </p>
                    <Link
                      href={service.pageHref}
                      onClick={(e) => e.stopPropagation()}
                      className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#A85A32] hover:bg-[#C8A265] hover:text-[#121110] text-white text-[10px] font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              );
            })}

            {/* Top Architectural End-Cap */}
            <div
              className="absolute left-0 top-1/2 rounded-xl border border-[#C8A265]/40 bg-[#141210] flex items-center justify-center"
              style={{
                width: "var(--block-w)",
                height: "var(--block-w)",
                marginTop: "calc(var(--block-w) / -2)",
                transform: "rotateX(90deg) translateZ(calc(var(--block-h) / 2))",
                backfaceVisibility: "hidden",
              }}
            >
              <div className="w-3/4 h-3/4 rounded-lg border border-dashed border-[#C8A265]/30 flex items-center justify-center">
                <span className="text-[10px] font-mono uppercase tracking-[0.35em] text-[#C8A265]/65">
                  NÃœFORM Â· 4D
                </span>
              </div>
            </div>

            {/* Bottom Architectural End-Cap */}
            <div
              className="absolute left-0 top-1/2 rounded-xl border border-[#C8A265]/40 bg-[#141210] flex items-center justify-center"
              style={{
                width: "var(--block-w)",
                height: "var(--block-w)",
                marginTop: "calc(var(--block-w) / -2)",
                transform: "rotateX(-90deg) translateZ(calc(var(--block-h) / 2))",
                backfaceVisibility: "hidden",
              }}
            >
              <div className="w-3/4 h-3/4 rounded-lg border border-[#C8A265]/25" />
            </div>
          </div>
        </div>

        {/* BOTTOM FULL-WIDTH STAGE CONTROLS BAR */}
        <div className="absolute bottom-4 sm:bottom-5 inset-x-4 sm:inset-x-8 lg:inset-x-12 z-20 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => rotateToFace(activeIndex - 1)}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-all cursor-pointer"
              aria-label="Previous service face"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer"
            >
              {isPaused ? (
                <>
                  <Play className="w-3 h-3 text-[#C8A265]" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3 text-[#C8A265]" />
                  <span>Pause</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => rotateToFace(activeIndex + 1)}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-all cursor-pointer"
              aria-label="Next service face"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15">
            {FOUR_D_SERVICES.map((svc, idx) => (
              <button
                key={svc.id}
                type="button"
                onClick={() => rotateToFace(idx)}
                aria-label={`Rotate to ${svc.title}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activeIndex === idx
                    ? "w-6 bg-[#C8A265]"
                    : "w-2 bg-white/35 hover:bg-white/65"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* FULL-WIDTH 4-COLUMN SERVICE DOCK BENEATH THE STAGE */}
      <div className="w-full px-4 sm:px-8 lg:px-12 pt-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {FOUR_D_SERVICES.map((service, idx) => {
            const Icon = service.icon;
            const isSelected = activeIndex === idx;
            const currentFacePhotoIdx = photoIndices[idx] ?? 0;

            return (
              <div
                key={service.id}
                onMouseEnter={() => rotateToFace(idx)}
                onClick={() => router.push(service.pageHref)}
                role="link"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    router.push(service.pageHref);
                  }
                }}
                className={`w-full text-left rounded-2xl border p-4 transition-all duration-300 cursor-pointer flex flex-col justify-between gap-3 ${
                  isSelected
                    ? "bg-white border-[#A85A32] shadow-[0_12px_30px_rgba(168,90,50,0.10)] ring-1 ring-[#A85A32]/30"
                    : "bg-white/80 hover:bg-white border-[#EAE7E1] hover:border-[#C8A265]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                        isSelected
                          ? "bg-[#121110] text-[#C8A265] border-[#121110]"
                          : "bg-[#F7F6F2] text-[#A85A32] border-[#EAE7E1]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[9px] font-extrabold uppercase tracking-widest text-[#A85A32] block truncate">
                        {service.tag}
                      </span>
                      <h3 className="text-sm sm:text-base font-black uppercase tracking-tight text-[#121110] truncate">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full shrink-0 ${
                      isSelected
                        ? "bg-[#121110] text-[#C8A265]"
                        : "bg-[#F7F6F2] text-[#66615B]"
                    }`}
                  >
                    {service.dimension}
                  </span>
                </div>

                <p className="text-xs text-[#66615B] leading-relaxed line-clamp-2 font-medium">
                  {service.description}
                </p>

                {/* Folder Thumbnail Swatches */}
                <div className="flex items-center gap-1.5">
                  {service.images.map((img, pIdx) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        selectServicePhoto(idx, pIdx);
                        rotateToFace(idx);
                      }}
                      title={img.caption}
                      className={`relative w-10 h-7 rounded-md overflow-hidden border transition-all cursor-pointer ${
                        currentFacePhotoIdx === pIdx
                          ? "border-[#A85A32] ring-1 ring-[#A85A32]"
                          : "border-[#EAE7E1] opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.caption}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#EAE7E1] gap-2">
                  <span className="text-[10px] font-bold text-[#45403B] truncate">
                    {service.specs[0]}
                  </span>
                  <div className="flex items-center gap-3 shrink-0">
                    <Link
                      href={service.pageHref}
                      onClick={(e) => e.stopPropagation()}
                      className="text-[10px] font-extrabold uppercase tracking-wider text-[#121110] hover:text-[#A85A32] underline underline-offset-2"
                    >
                      Guide
                    </Link>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenConsultation(service.consultationService);
                      }}
                      className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-[#A85A32] hover:text-[#121110] transition-colors cursor-pointer"
                    >
                      <span>Book</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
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

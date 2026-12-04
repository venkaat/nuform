export interface ServiceItem {
  id: string;
  category: "interior" | "exterior" | "curtains";
  categoryLabel: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  tag: string;
  image: string;
  pageHref: string;
}

export const CLIENT_SERVICES: ServiceItem[] = [
  // --- 1. INTERIOR (7 services) ---
  {
    id: "modular-kitchen",
    category: "interior",
    categoryLabel: "Interior Works",
    title: "Modular Kitchen",
    shortDesc: "Ergonomic island setups, seamless quartz countertops & soft-close Blum hardware.",
    fullDesc: "Precision German CNC joinery, moisture-resistant acrylic & PU finishes, seamless quartz waterfall islands, and custom pantry pullouts.",
    tag: "SIGNATURE",
    image: "/images/Kitchen/IMG_20251031_125838.webp",
    pageHref: "/modular-kitchen",
  },
  {
    id: "tv-unit-wall-panelling",
    category: "interior",
    categoryLabel: "Interior Works",
    title: "TV Unit & Wall Panelling",
    shortDesc: "Contemporary media walls, fluted oak louvers & Italian Calacatta sintered marble.",
    fullDesc: "Bespoke acoustic louvers, bookmatched marble slabs, floating consoles with concealed cable routing & ambient 3000K LED backlighting.",
    tag: "FEATURED",
    image: "/images/luxury_living_suite.webp",
    pageHref: "/pvc-upvc-works#wpc-fluted-louvers",
  },
  {
    id: "balcony-sitout",
    category: "interior",
    categoryLabel: "Interior Works",
    title: "Balcony & Sit-out Decor",
    shortDesc: "Weatherproof teak deck tiles, artificial vertical gardens & relaxing lounge seating.",
    fullDesc: "Outdoor terrace retreats featuring composite deck flooring, vertical green walls, ambient hanging pendants & weatherproof swing loungers.",
    tag: "OUTDOOR",
    image: "/images/cat_outdoor.webp",
    pageHref: "/aluminium-work#louvers-pergolas",
  },
  {
    id: "false-ceiling-lighting",
    category: "interior",
    categoryLabel: "Interior Works",
    title: "False Ceiling & Lighting Designs",
    shortDesc: "Gypsum cove ceiling, magnetic architectural tracks & smart dimmable scene LEDs.",
    fullDesc: "Seamless acoustic false ceilings, recessed continuous 3000K cove glow, magnetic snap-in spot fixtures & smartphone app scene automation.",
    tag: "LIGHTING",
    image: "/images/Falls_ceiling/IMG_1648.webp",
    pageHref: "/false-ceiling",
  },
  {
    id: "home-theatre",
    category: "interior",
    categoryLabel: "Interior Works",
    title: "Home Theatre Design & Setup",
    shortDesc: "Dolby Atmos acoustic panelling, fiber-optic starlight ceiling & 4K cinema projection.",
    fullDesc: "Calibrated room acoustics, bass traps, high-density velvet wall panels, tiered motorized leather recliners & galaxy starlight ceilings.",
    tag: "LUXURY",
    image: "/images/luxury_home_theatre.webp",
    pageHref: "/soundproofing-studio",
  },
  {
    id: "toughened-glass",
    category: "interior",
    categoryLabel: "Interior Works",
    title: "Toughened Glass Works",
    shortDesc: "Frameless shower cubicles, glass railings, sliding acoustic partitions & tinted mirrors.",
    fullDesc: "10mm-12mm architectural tempered safety glass, sound-dampening sliding partitions, bronze-tinted wardrobe glass & brass-framed mirrors.",
    tag: "GLASS CRAFT",
    image: "/images/luxury_master_bedroom.webp",
    pageHref: "/toughened-glass",
  },
  {
    id: "aluminium-fabrication",
    category: "interior",
    categoryLabel: "Interior Works",
    title: "Aluminium Fabrication",
    shortDesc: "Slimline Euro-groove windows, sliding glass partitions & architectural louvers.",
    fullDesc: "Anodized and powder-coated premium slim profile frames, thermal-break double glazing, acoustic seals & heavy-duty roller track systems.",
    tag: "FABRICATION",
    image: "/images/cat_workspace.webp",
    pageHref: "/aluminium-work",
  },

  // --- 2. EXTERIOR (4 services) ---
  {
    id: "acp-cladding",
    category: "exterior",
    categoryLabel: "Exterior Works",
    title: "ACP Cladding",
    shortDesc: "High-grade Aluminium Composite Panel facade cladding for luxury villas & towers.",
    fullDesc: "Weatherproof, fire-retardant PVDF exterior wall cladding, wooden texture panels, 3D parametric facade geometric designs & seamless jointing.",
    tag: "FACADE",
    image: "/images/acp_cladding/IMG_2804.webp",
    pageHref: "/acp-cladding",
  },
  {
    id: "structural-glazing",
    category: "exterior",
    categoryLabel: "Exterior Works",
    title: "Glazing & Glass Facades",
    shortDesc: "Spider glazing, curtain wall systems & structural exterior glass engineering.",
    fullDesc: "UV-reflective architectural curtain glass facades, stainless steel spider fitting systems, sound-dampening laminate glass & modern commercial frontages.",
    tag: "GLAZING",
    image: "/images/acp_cladding/IMG_2802.webp",
    pageHref: "/toughened-glass#commercial-glazing",
  },
  {
    id: "sign-boards",
    category: "exterior",
    categoryLabel: "Exterior Works",
    title: "Architectural Sign Boards",
    shortDesc: "3D acrylic LED channel letters, metal backlit signage & brass entrance logos.",
    fullDesc: "Precision laser-cut brass, stainless steel, and edge-lit acrylic signage with weatherproof Samsung LED modules for corporate & luxury villa entrances.",
    tag: "SIGNAGE",
    image: "/images/acp_cladding/IMG_20260419_070131.webp",
    pageHref: "/acp-cladding#acp-3d-signage",
  },
  {
    id: "exterior-roofing",
    category: "exterior",
    categoryLabel: "Exterior Works",
    title: "Exterior Roofing & Pergolas",
    shortDesc: "Tensile membrane roofs, polycarbonate skylights & aluminium louvered pergolas.",
    fullDesc: "Heavy-duty terrace roofing structures, motorized louvered pergolas, acoustic puff sheet canopies, and tempered glass skylights for open courtyards.",
    tag: "ROOFING",
    image: "/images/cafe_ceiling_greenery.webp",
    pageHref: "/aluminium-work#louvers-pergolas",
  },

  // --- 3. CURTAINS & BLINDS (OR) SHADES ---
  {
    id: "blinds-and-curtains",
    category: "curtains",
    categoryLabel: "Curtains & Blinds (or) Shades",
    title: "All Types of Blinds & Curtains",
    shortDesc: "Motorized smart blinds, blackout drapes, Roman shades, zebra & wooden Venetian blinds.",
    fullDesc: "Motorized Somfy smart blinds, luxury Belgian linen drapes, wooden Venetian blinds, zebra day-and-night shades, Roman blinds & acoustic blackout curtains.",
    tag: "SHADES",
    image: "/images/luxury_master_bedroom.webp",
    pageHref: "/pvc-upvc-works#upvc-balcony-french",
  },
];

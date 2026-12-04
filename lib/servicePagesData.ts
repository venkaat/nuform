export interface ServiceVariant {
  id: string;
  number: string;
  title: string;
  tagline: string;
  bestFor: string;
  specsLabel: string;
  performanceRating: string;
  turnaround: string;
  image: string;
  overview: string;
  indianContext: string;
  pros: string[];
  cons: string[];
  nuformTip: string;
  consultationTopic: string;
}

export interface ServicePageConfig {
  slug: string;
  eyebrow: string;
  titleLine1: string;
  titleHighlight: string;
  titleLine2?: string;
  subtitle: string;
  heroCardEyebrow: string;
  heroCardTitle: string;
  standards: { title: string; desc: string }[];
  consultationDefault: string;
  ctaTitle: string;
  ctaDesc: string;
  variants: ServiceVariant[];
}

export const SERVICE_PAGES: Record<string, ServicePageConfig> = {
  "false-ceiling": {
    slug: "false-ceiling",
    eyebrow: "ARCHITECTURAL CEILING & LIGHTING SYSTEMS",
    titleLine1: "False Ceiling &",
    titleHighlight: "Luminous Volumes",
    subtitle:
      "Transform flat concrete slabs into sculpted architectural ceilings with recessed 3000K cove illumination, concealed AC ducting, acoustic dampening, and magnetic track lighting.",
    heroCardEyebrow: "NÃœFORM CEILING ENGINEERING",
    heroCardTitle: "Precision Framing & Glare-Free Lighting",
    standards: [
      {
        title: "0.5mm GI Perimeter Channels",
        desc: "Rust-proof galvanized steel framing laser-leveled to prevent sag or hairline cracks over decades.",
      },
      {
        title: "Moisture-Resistant Gypsum Boards",
        desc: "12.5mm Saint-Gobain Gyproc & fire-rated boards suited for humid coastal Indian climates.",
      },
      {
        title: "Layered 3000K Smart Lighting",
        desc: "Seamless aluminum-profile cove strips, anti-glare COB downlights & app-dimmable magnetic tracks.",
      },
    ],
    consultationDefault: "False Ceiling & Lighting Designs",
    ctaTitle: "Elevate Every Room Above Eye Level",
    ctaDesc:
      "Book a site ceiling & lighting layout audit with Lead Architect Ranjith Parameswaran, complete with 3D lux distribution previews.",
    variants: [
      {
        id: "gypsum-cove",
        number: "01",
        title: "Gypsum Cove False Ceiling",
        tagline: "Continuous 3000K Indirect Glow Â· Seamless Finish",
        bestFor: "Living Rooms, Master Bedrooms & Apartments",
        specsLabel: "12.5mm Gyproc Board Â· 4â€“6 in. Drop",
        performanceRating: "Crack-Free Seamless",
        turnaround: "7â€“12 Days",
        image: "/images/Falls_ceiling/IMG_1648.webp",
        overview:
          "The gold standard of contemporary Indian residences, Gypsum Cove ceilings drop selectively along room perimeters to house warm indirect LED strips and recessed COB spotlights while preserving central ceiling height.",
        indianContext:
          "Conceals split-AC copper piping, curtain pelmets, and electrical conduits cleanly while keeping central ceiling fans unobstructed.",
        pros: [
          "Ultra-smooth monolithic finish with zero visible joints",
          "Soft indirect 3000K cove light eliminates harsh overhead glare",
          "Fast, dry modular installation with minimal site mess",
        ],
        cons: [
          "Not suited for open damp balconies without moisture-grade board",
          "Requires planned access traps if concealing ductable AC units",
        ],
        nuformTip:
          "Always house cove LED strips inside anodized aluminum diffuser channels so individual LED dots never reflect off glossy floor tiles.",
        consultationTopic: "False Ceiling & Lighting Designs",
      },
      {
        id: "matte-charcoal",
        number: "02",
        title: "Charcoal Matte & Architectural Spot Ceiling",
        tagline: "Deep Studio Contrast Â· Glare-Free Downlights",
        bestFor: "Studios, Salons, Executive Offices & Lounges",
        specsLabel: "Acoustic Gypsum Â· Deep-Recessed COB",
        performanceRating: "High Visual Contrast",
        turnaround: "7â€“10 Days",
        image: "/images/Falls_ceiling/IMG_20260427_112310.webp",
        overview:
          "A dark matte architectural ceiling plane paired with precision warm-white downlights focuses visual attention on furniture, feature walls, and fluted wood panels without ceiling glare.",
        indianContext:
          "Increasingly popular in boutique studios, salons, and media rooms across Chennai where dramatic focus lighting enhances brand ambience.",
        pros: [
          "Hides ceiling fixtures and ductwork visually against a matte dark plane",
          "Makes fluted wall paneling and mirrors pop dramatically",
          "Quick repaint and spot-replacement maintainability",
        ],
        cons: [
          "Needs higher-lumen task fixtures since dark surfaces absorb ambient bounce",
          "Requires matte emulsion finish to avoid roller sheen marks",
        ],
        nuformTip:
          "Pair matte charcoal ceilings with 3000Kâ€“4000K CRI-90+ deep-baffled COB downlights for true-to-life skin and material color rendering.",
        consultationTopic: "False Ceiling & Lighting Designs",
      },
      {
        id: "commercial-greenery",
        number: "03",
        title: "Commercial Greenery & Suspended Grid Ceiling",
        tagline: "Biophilic Metal Mesh Â· Cassette AC Integration",
        bestFor: "Cafes, Retail Flagships, Restaurants & Lobbies",
        specsLabel: "Powder-Coated MS Grid Â· Acoustic Baffles",
        performanceRating: "100% Service Accessible",
        turnaround: "10â€“14 Days",
        image: "/images/Falls_ceiling/IMG_0020.webp",
        overview:
          "Combines suspended powder-coated architectural grids, artificial vertical foliage, and floating gypsum canopies around commercial cassette ACs and pendant fixtures.",
        indianContext:
          "Allows commercial kitchens, cafes, and showrooms easy overhead access to sprinkler lines, CCTV, and cassette AC servicing without cutting gypsum.",
        pros: [
          "Creates an instant Instagram-worthy biophilic focal canopy",
          "Full overhead utility access for commercial HVAC & sprinklers",
          "Breaks up echo and reverberation in busy dining halls",
        ],
        cons: [
          "Suspended foliage grids require periodic dust vacuuming",
          "Requires careful structural anchoring for heavy pendant loads",
        ],
        nuformTip:
          "Keep cassette AC louvers flush with a framed gypsum island while wrapping dining zones in open metal greenery grids and warm rattan pendants.",
        consultationTopic: "False Ceiling & Lighting Designs",
      },
      {
        id: "magnetic-track",
        number: "04",
        title: "Magnetic Track & Double-Height Cove Ceiling",
        tagline: "Snap-In Modular Fixtures Â· Penthouse Precision",
        bestFor: "Luxury Living Suites, Penthouses & Art Galleries",
        specsLabel: "48V Low-Voltage Recessed Magnetic Track",
        performanceRating: "Reconfigurable Lighting",
        turnaround: "12â€“16 Days",
        image: "/images/luxury_living_suite.webp",
        overview:
          "Recessed flush-mounted 48V magnetic tracks let you snap, slide, and swap floodlights, linear bars, and accent spotlights anywhere along the ceiling track without calling an electrician.",
        indianContext:
          "Ideal for double-height villas and residences with rotating artwork or evolving dining/sofa layouts.",
        pros: [
          "Tool-free fixture repositioning whenever furniture or art changes",
          "Ultra-minimal architectural slit aesthetic with zero bulky housings",
          "Supports smart dimming & warm-to-cool scene automation",
        ],
        cons: [
          "48V drivers must be installed in accessible concealed locations",
          "Higher initial hardware cost than standard fixed COB downlights",
        ],
        nuformTip:
          "Combine perimeter 3000K coves for ambient wash with twin parallel recessed magnetic tracks for razor-sharp task and art illumination.",
        consultationTopic: "False Ceiling & Lighting Designs",
      },
      {
        id: "acoustic-starlight",
        number: "05",
        title: "Acoustic & Fiber-Optic Starlight Ceiling",
        tagline: "Sound-Absorbing Micro-Perforations Â· Cinema Sky",
        bestFor: "Home Theatres, Listening Rooms & Master Suites",
        specsLabel: "Glasswool Core Â· 0.85 NRC Â· PMMA Fibers",
        performanceRating: "NRC 0.85 Acoustic",
        turnaround: "14â€“18 Days",
        image: "/images/luxury_home_theatre.webp",
        overview:
          "Engineered with acoustic backing, dark fabric stretch or perforated panels, and twinkling fiber-optic constellations for zero-reflection cinema immersion.",
        indianContext:
          "Eliminates overhead slap-echo in dedicated home theatres and protects upstairs bedrooms from Dolby Atmos subwoofer rumble.",
        pros: [
          "Controls vertical acoustic reflections and tightens Atmos overhead clarity",
          "Conceals in-ceiling Dolby Atmos height speakers flush behind fabric",
          "Delivers bespoke programmable starlight ambience",
        ],
        cons: [
          "Needs minimum 6â€“8 inch ceiling plenum depth for acoustic wool & Atmos speakers",
          "Specialized installation by acoustic & lighting technicians",
        ],
        nuformTip:
          "Use black acoustic stretch fabric over 50mm high-density rockwool in the ceiling tray for pure cinema blackness and acoustic absorption.",
        consultationTopic: "Home Theatre Design & Setup",
      },
    ],
  },

  "aluminium-work": {
    slug: "aluminium-work",
    eyebrow: "ARCHITECTURAL METAL & FENESTRATION",
    titleLine1: "Aluminium Work &",
    titleHighlight: "Euro-Groove Systems",
    subtitle:
      "Precision-extruded slimline architectural aluminium doors, balcony sliders, acoustic glass partitions, and weather-sealed windows engineered for Chennai's coastal climate.",
    heroCardEyebrow: "NÃœFORM METAL FABRICATION",
    heroCardTitle: "Corrosion-Proof Slimline Extrusions",
    standards: [
      {
        title: "6063-T6 Architectural Grade",
        desc: "Heavy-wall virgin aluminium extrusions with 25-micron anodizing or PVDF coastal powder coating.",
      },
      {
        title: "Ultra-Slim 20mm Sightlines",
        desc: "Minimal interlock profiles maximize daylight and panoramic views without bulky window frames.",
      },
      {
        title: "EPDM Acoustic & Rain Gaskets",
        desc: "Multi-point locking with dual EPDM seals blocking monsoon rain, dust, and street noise.",
      },
    ],
    consultationDefault: "Aluminium Fabrication",
    ctaTitle: "Upgrade to Precision Aluminium Fenestration",
    ctaDesc:
      "Schedule an on-site laser aperture measurement for slimline sliders, thermal-break windows, or office glass partitions.",
    variants: [
      {
        id: "slimline-sliders",
        number: "01",
        title: "Slimline Balcony & Patio Sliding Doors",
        tagline: "20mm Interlock Profiles Â· Flush Floor Tracks",
        bestFor: "Villas, Penthouse Terraces & Living Room Balconies",
        specsLabel: "18â€“22mm Slim Interlock Â· Up to 12ft Height",
        performanceRating: "Coastal Grade Anodized",
        turnaround: "14â€“21 Days",
        image: "/images/services/aluminium-sliding.webp",
        overview:
          "Ultra-slim anodized black or champagne aluminium frames carry towering toughened or double-glazed glass panels smoothly on stainless-steel concealed bearings.",
        indianContext:
          "Withstands Chennai's high wind loads and coastal salt air without warping, swelling, or rustingâ€”while seamlessly connecting living rooms to gardens and balconies.",
        pros: [
          "Expansive unobstructed glass views with minimal metal frame visual clutter",
          "Effortless fingertip glide even on massive 10â€“12 ft tall glass shutters",
          "Recessed flush floor tracks prevent tripping hazards",
        ],
        cons: [
          "Requires precision floor screed leveling before track installation",
          "Higher cost than conventional bulky 3-track builder aluminium",
        ],
        nuformTip:
          "Always specify SS-304 stainless steel rollers and concealed drainage weep slots on balcony-facing tracks for monsoon resilience.",
        consultationTopic: "Aluminium Fabrication",
      },
      {
        id: "office-partitions",
        number: "02",
        title: "Acoustic Aluminium & Glass Partitions",
        tagline: "Slim Grid Mullions Â· 38â€“42 dB Sound Isolation",
        bestFor: "Home Offices, Corporate Cabins & Conference Rooms",
        specsLabel: "45mm / 80mm Slim Profile Â· Double Glazing",
        performanceRating: "STC 38â€“42 Acoustic",
        turnaround: "10â€“14 Days",
        image: "/images/cat_workspace.webp",
        overview:
          "Modular demountable aluminium frames fitted with laminated or double-glazed acoustic glass divide workspaces visually without sacrificing natural light.",
        indianContext:
          "Ideal for executive home studies and commercial offices needing quiet Zoom/boardroom privacy while keeping an open, daylight-filled floor plan.",
        pros: [
          "Clean modern grid aesthetic in matte black, bronze, or brushed champagne",
          "Can integrate concealed Venetian blinds inside double-glazed cavities",
          "Dry, demountable assembly with zero masonry dust",
        ],
        cons: [
          "Single-glazed partitions offer less acoustic isolation than double-glazed units",
          "Glass surfaces require regular wiping in high-touch zones",
        ],
        nuformTip:
          "Use 10mm acoustic laminated glass inside a 45mm matte black profile with drop-down door seals for crisp conference-room quiet.",
        consultationTopic: "Aluminium Fabrication",
      },
      {
        id: "wardrobe-profiles",
        number: "03",
        title: "Anodized Wardrobe & Kitchen Glass Profiles",
        tagline: "Zero-Handle Edge Pulls Â· Fluted & Tinted Glass",
        bestFor: "Walk-In Wardrobes, Crockery Units & Upper Cabinets",
        specsLabel: "19mm / 22mm Brushed Gold, Black & Rose Profiles",
        performanceRating: "Concealed Soft-Close",
        turnaround: "10â€“15 Days",
        image: "/images/luxury_master_bedroom.webp",
        overview:
          "Precision-mitered aluminium shutter frames encase bronze, grey-tinted, or fluted architectural glass for luxury walk-in closets and modular kitchen uppers.",
        indianContext:
          "100% termite-proof and moisture-immune around wet kitchens and bathrooms, paired with integrated concealed hinge sockets.",
        pros: [
          "Sleek metallic edge lines with integrated Gola or edge-pull handles",
          "Paired with internal wardrobe LED strips for luxury boutique display",
          "Never swells or warps in humid monsoon seasons",
        ],
        cons: [
          "Requires accurate CNC hinge boring for soft-close cup hinges",
          "Transparent glass demands tidy internal closet organization",
        ],
        nuformTip:
          "Combine champagne-anodized aluminium frames with dark smoked glass and warm 3000K vertical wardrobe sensor lights.",
        consultationTopic: "Aluminium Fabrication",
      },
      {
        id: "casement-windows",
        number: "04",
        title: "Euro-Groove Casement & Thermal-Break Windows",
        tagline: "Multi-Point Locking Â· Heat & Dust Barrier",
        bestFor: "Bedrooms, Street-Facing Homes & High-Rise Flats",
        specsLabel: "Thermal-Break Polyamide Strip Â· DGU Glass",
        performanceRating: "Up to 35% AC Savings",
        turnaround: "14â€“18 Days",
        image: "/images/cat_outdoor.webp",
        overview:
          "European Euro-groove casement windows clamp tightly against dual EPDM compression gaskets using multi-point espagnolette locks, sealing out traffic noise and heat.",
        indianContext:
          "Dramatically cuts Chennai summer heat transfer and traffic dustâ€”reducing air-conditioning load while resisting cyclonic wind pressure.",
        pros: [
          "Superior air-tightness and acoustic damping compared to sliding windows",
          "100% window opening for maximum natural cross-ventilation",
          "Integrated pleated mosquito mesh options available",
        ],
        cons: [
          "Inward or outward swing requires clear adjacent space for curtains or grills",
          "Thermal-break profiles carry a premium over non-thermal systems",
        ],
        nuformTip:
          "Pair Euro-groove casements with 24mm Low-E Double Glazed Units (DGU) on west-facing bedrooms to slash afternoon heat gain.",
        consultationTopic: "Aluminium Fabrication",
      },
      {
        id: "louvers-pergolas",
        number: "05",
        title: "Architectural Aluminium Louvers & Pergolas",
        tagline: "Wood-Grain Powder Finish Â· Sun & Rain Control",
        bestFor: "Balconies, Terrace Sit-Outs, Facades & Stairwells",
        specsLabel: "50Ã—50 / 100Ã—50mm Extruded Fins Â· Motorized Option",
        performanceRating: "20-Year Weatherproof",
        turnaround: "12â€“18 Days",
        image: "/images/hero_living_room.webp",
        overview:
          "Extruded aluminium fins in realistic teak wood-grain sublimation or matte charcoal create striking privacy screens, sun-breakers, and weatherproof terrace pergolas.",
        indianContext:
          "Delivers the warmth of solid teak outdoors without annual polishing, cracking, or monsoon rot.",
        pros: [
          "Zero maintenance compared to real exterior timber",
          "Filters harsh tropical afternoon sun while allowing airflow",
          "Can be motorized for adjustable terrace louver roofs",
        ],
        cons: [
          "Requires heavy-duty anchor-bolted MS/aluminium sub-framing",
          "Close-spaced fins need pressure washing once or twice a year",
        ],
        nuformTip:
          "Use timber-sublimated vertical aluminium fins across utility balconies to hide AC outdoor units and washing areas seamlessly.",
        consultationTopic: "Exterior Roofing & Pergolas",
      },
    ],
  },

  "toughened-glass": {
    slug: "toughened-glass",
    eyebrow: "TEMPERED & LAMINATED SAFETY GLASS",
    titleLine1: "Toughened Glass &",
    titleHighlight: "Structural Glazing",
    subtitle:
      "Architectural 10mmâ€“12mm Saint-Gobain tempered and PVB-laminated safety glass engineered for frameless shower enclosures, floating railings, acoustic partitions, and storefronts.",
    heroCardEyebrow: "NÃœFORM GLASS CRAFT",
    heroCardTitle: "4â€“5x Stronger Tempered Safety Precision",
    standards: [
      {
        title: "Saint-Gobain 10mmâ€“12mm Tempered",
        desc: "Heat-strengthened toughened glass engineered to crumble into harmless blunt granules under extreme impact.",
      },
      {
        title: "SS-316 Marine Grade Hardware",
        desc: "Corrosion-proof spider fittings, hydraulic patch fittings, and U-channels rated for coastal humidity.",
      },
      {
        title: "Fluted, Tinted & Lacquered Options",
        desc: "Ultra-clear low-iron, smoked bronze, reeded fluted, frosted acid-etched & back-painted finishes.",
      },
    ],
    consultationDefault: "Toughened Glass Works",
    ctaTitle: "Sculpt Light & Space With Safety Glass",
    ctaDesc:
      "Book a site glass templating visit for frameless bathrooms, acoustic glass walls, or laminated staircase balustrades.",
    variants: [
      {
        id: "fluted-partitions",
        number: "01",
        title: "Fluted & Bronze-Tinted Sliding Partitions",
        tagline: "Light-Diffusing Privacy Â· Concealed Top Tracks",
        bestFor: "Living-Dining Dividers, Kitchens & Dressing Rooms",
        specsLabel: "10â€“12mm Reeded / Tinted Tempered Â· Soft-Close",
        performanceRating: "Zero Floor Track",
        turnaround: "10â€“14 Days",
        image: "/images/services/toughened-glass.webp",
        overview:
          "Architectural fluted (reeded) or smoked bronze toughened glass panels glide smoothly on ceiling-mounted soft-close tracks to zone spaces without blocking daylight.",
        indianContext:
          "Perfect for Indian homes wanting to close off an open kitchen during heavy tadka cooking or separate pooja/study zones elegantly.",
        pros: [
          "Preserves bright natural daylight while softly obscuring clutter behind fluted glass",
          "Top-hung telescopic tracks keep the floor completely seamless",
          "Elevates interiors with resort-grade luxury appeal",
        ],
        cons: [
          "Ceiling slab or structural steel beam is required to carry heavy glass weight",
          "Fluted grooves should face away from cooking grease zones for easy wiping",
        ],
        nuformTip:
          "Orient the textured fluted side outward toward the living area and keep the smooth flat glass face inside the kitchen for effortless cleaning.",
        consultationTopic: "Toughened Glass Works",
      },
      {
        id: "shower-cubicles",
        number: "02",
        title: "Frameless 10mmâ€“12mm Shower Cubicles",
        tagline: "Strict Wet-Dry Bathroom Separation Â· SS-316 Hinges",
        bestFor: "Master Bathrooms, Guest Baths & Penthouse Suites",
        specsLabel: "10mm Clear / Low-Iron Glass Â· Silicone Seals",
        performanceRating: "100% Rust-Free SS-316",
        turnaround: "5â€“8 Days",
        image: "/images/cat_bathroom.webp",
        overview:
          "Custom laser-measured 10mm toughened glass panels with precision magnetic PVC door sweeps keep bathroom vanities and dry zones completely splash-free.",
        indianContext:
          "Essential for modern Indian bathrooms where wet shower spray otherwise ruins wooden vanity drawers and slippery floors.",
        pros: [
          "Makes compact bathrooms feel larger and spa-like compared to masonry walls",
          "Transparent magnetic sweeps prevent water leakage completely",
          "Fast 5â€“8 day templating and installation turnaround",
        ],
        cons: [
          "Hard water spots require hydrophobic nano-coating or quick squeegeeing",
          "Toughened glass cannot be cut or drilled on-site after tempering",
        ],
        nuformTip:
          "Apply a factory hydrophobic glass shield coating and opt for Ultra-Clear Low-Iron glass so white marble tiles don't take on a greenish tint.",
        consultationTopic: "Toughened Glass Works",
      },
      {
        id: "glass-railings",
        number: "03",
        title: "Laminated Glass Balustrades & Stair Railings",
        tagline: "13.52mmâ€“17.52mm PVB Laminated Â· Frameless Spigots",
        bestFor: "Duplex Staircases, Double-Height Galleries & Balconies",
        specsLabel: "6+6 / 8+8 SGP Laminated Â· SS-316 Base Shoe",
        performanceRating: "High-Load Safety Rated",
        turnaround: "12â€“16 Days",
        image: "/images/hero_living_room.webp",
        overview:
          "Two sheets of toughened glass bonded by a tear-resistant PVB/SGP interlayer sit cleanly inside recessed aluminium base shoes or brushed brass spigotsâ€”holding firm even if cracked.",
        indianContext:
          "Delivers safe child-friendly fall protection on duplex staircases and high-rise balconies without obstructing views.",
        pros: [
          "Laminated interlayer holds glass shards intact in the rare event of breakage",
          "Uninterrupted panoramic sightlines across staircases and balconies",
          "Available with slim brushed-brass or solid teak top handrails",
        ],
        cons: [
          "Higher cost than simple mild-steel or SS pipe railings",
          "Outdoor balcony glass collects dust and rain spots periodically",
        ],
        nuformTip:
          "Always specify Laminated Toughened Glass (never single-pane monolithic glass) for elevated balcony railings and duplex stairs.",
        consultationTopic: "Toughened Glass Works",
      },
      {
        id: "wardrobe-kitchen-glass",
        number: "04",
        title: "Tinted & Back-Painted Architectural Glass",
        tagline: "Lacobel Backsplashes Â· Smoked Display Shutters",
        bestFor: "Modular Kitchens, Crockery Cabinets & Feature Walls",
        specsLabel: "6mm Lacquered Toughened / 5mm Tinted Glass",
        performanceRating: "Heat & Stain Proof",
        turnaround: "7â€“10 Days",
        image: "/images/Kitchen/IMG_20251031_125838.webp",
        overview:
          "Joint-free toughened back-painted glass backsplashes wipe clean of Indian turmeric and oil splatters in seconds, while smoked glass shutters elevate overhead cabinetry.",
        indianContext:
          "Eliminates dirty tile grout lines behind gas stoves and adds sleek depth to compact apartment kitchens.",
        pros: [
          "Zero grout linesâ€”100% stain-proof against turmeric, oil, and steam",
          "Available in custom RAL shades to match any cabinet laminate",
          "Reflects light to make smaller kitchens feel brighter",
        ],
        cons: [
          "Socket cutouts must be laser-measured precisely before tempering",
          "Requires flat wall plastering before silicone installation",
        ],
        nuformTip:
          "Always toughen back-painted glass installed behind a gas hob so radiant burner heat never causes thermal stress cracking.",
        consultationTopic: "Toughened Glass Works",
      },
      {
        id: "commercial-glazing",
        number: "05",
        title: "Frameless Storefront & Spider Glazing",
        tagline: "12mm Clear Toughened Â· Patch & Floor Spring Doors",
        bestFor: "Cafes, Retail Boutiques, Showrooms & Commercial Lobbies",
        specsLabel: "12mm Clear Toughened Â· Dorma/Ozone Floor Springs",
        performanceRating: "Heavy Commercial Cycle",
        turnaround: "10â€“14 Days",
        image: "/images/acp_cladding/IMG_2802.webp",
        overview:
          "Full-height 12mm frameless tempered shopfronts with heavy-duty hydraulic floor springs and SS patch fittings showcase retail interiors cleanly to street foot traffic.",
        indianContext:
          "Showcases cafes, salons, and retail stores seamlessly while maintaining strict indoor air-conditioning containment.",
        pros: [
          "Maximum storefront visibility inviting walk-in customers",
          "Smooth hydraulic self-closing swing doors for high footfall",
          "Pairs seamlessly with ACP cladding facades and 3D signage",
        ],
        cons: [
          "Needs clear vinyl safety manifestation decals at eye level",
          "Floor spring pit requires 50mm floor pocket cutting at threshold",
        ],
        nuformTip:
          "Use heavy-duty Dorma or Ozone hydraulic floor springs rated for 120kg+ door weights on busy retail entrances.",
        consultationTopic: "Glazing & Glass Facades",
      },
    ],
  },

  "soundproofing-studio": {
    slug: "soundproofing-studio",
    eyebrow: "ACOUSTIC ISOLATION & STUDIO ENGINEERING",
    titleLine1: "Soundproofing Studio &",
    titleHighlight: "Acoustic Isolation",
    subtitle:
      "Multi-layered STC-55+ soundproofing systems combining rockwool cavities, Mass-Loaded Vinyl (MLV), acoustic PET felt panelling, and sealed doors for studios, podcasts, and serene homes.",
    heroCardEyebrow: "NÃœFORM ACOUSTIC LAB",
    heroCardTitle: "Isolation (Blocking Noise) + Treatment (Echo Control)",
    standards: [
      {
        title: "STC-55+ Multi-Layer Barriers",
        desc: "Double-stud decoupled drywall filled with 64â€“96 kg/mÂ³ rockwool and 2mmâ€“3mm Mass-Loaded Vinyl.",
      },
      {
        title: "NRC 0.85+ Surface Absorption",
        desc: "High-density acoustic PET felt tiles, micro-perforated timber louvers, and corner bass traps.",
      },
      {
        title: "Zero Weak-Link Sealing",
        desc: "Perimeter acoustic sealant, drop-down door threshold sweeps, and laminated double-glazed studio windows.",
      },
    ],
    consultationDefault: "Soundproofing & Acoustic Isolation",
    ctaTitle: "Engineer True Silence & Studio Acoustics",
    ctaDesc:
      "Book an acoustic decibel assessment with our studio engineers for recording booths, home theatres, or noisy street-facing bedrooms.",
    variants: [
      {
        id: "vocal-podcast-booth",
        number: "01",
        title: "Vocal, Dubbing & Podcast Recording Booths",
        tagline: "Dead-Quiet Noise Floor Â· Geometric PET Felt Arrays",
        bestFor: "Creators, Musicians, Dubbing Studios & Voice-Over Rooms",
        specsLabel: "STC 52â€“58 Wall Core Â· RT60 < 0.25s",
        performanceRating: "Broadcast Grade Quiet",
        turnaround: "14â€“21 Days",
        image: "/images/Soundproofing/IMG_1511.webp",
        overview:
          "Custom-engineered modular recording booths combining decoupled acoustic wall cavities, full-coverage geometric PET felt panels, treated ceilings, and low-noise silent split-AC integration.",
        indianContext:
          "Blocks honking street traffic, construction noise, and household chatter completely so condenser microphones capture crystal-clear dry vocals.",
        pros: [
          "Dramatically lowers ambient noise floor for clean studio condenser mics",
          "Eliminates boxy room flutter-echo with multi-color acoustic PET felt",
          "Includes isolated electrical points and silent air-conditioning routing",
        ],
        cons: [
          "High-isolation acoustic walls reduce interior room width by 3â€“5 inches per side",
          "Requires dedicated silent/baffled ventilation to stay cool during long sessions",
        ],
        nuformTip:
          "Never mount electrical switchboards directly back-to-back across studio wallsâ€”stagger junction boxes and wrap them in acoustic putty pads.",
        consultationTopic: "Soundproofing & Acoustic Isolation",
      },
      {
        id: "checkerboard-acoustic",
        number: "02",
        title: "Checkered Acoustic Felt & Music Practice Rooms",
        tagline: "Architectural Monochrome Â· Balanced Sound Absorption",
        bestFor: "Mixing Rooms, Jam Rooms, Gaming Setups & Quiet Studies",
        specsLabel: "12mmâ€“24mm Compressed PET Felt + Backing Core",
        performanceRating: "NRC 0.85 Absorption",
        turnaround: "10â€“14 Days",
        image: "/images/Soundproofing/IMG_2794.webp",
        overview:
          "Floor-to-ceiling precision-cut acoustic felt tiles arranged in clean architectural checkerboard patterns tame harsh mid- and high-frequency reflections while looking effortlessly sleek.",
        indianContext:
          "Turns spare bedrooms in urban apartments into crisp mixing rooms or disturbance-free WFH executive booths.",
        pros: [
          "Tackable, eco-friendly, formaldehyde-free PET felt surface",
          "Full-wall coverage removes harsh room slap without bulky foam pyramids",
          "Clean geometric aesthetic suited for video calls and client visits",
        ],
        cons: [
          "Felt alone absorbs echo inside the room; blocking heavy outside bass still needs rockwool/MLV behind it",
          "Requires careful laser alignment for crisp tile seams",
        ],
        nuformTip:
          "Mount acoustic felt panels over a 50mm furred air-gap filled with high-density mineral wool to double low-mid frequency absorption.",
        consultationTopic: "Soundproofing & Acoustic Isolation",
      },
      {
        id: "acoustic-doors",
        number: "03",
        title: "Sealed Acoustic Doors & Studio Isolation",
        tagline: "Compression Gaskets Â· Automatic Drop-Down Thresholds",
        bestFor: "Studio Entrances, Home Theatres & Executive Cabins",
        specsLabel: "50â€“65mm Solid Core + MLV + Drop Seal",
        performanceRating: "STC 42â€“48 Door Rating",
        turnaround: "10â€“15 Days",
        image: "/images/Soundproofing/IMG_1513.webp",
        overview:
          "A single millimeter air-gap around a door leaks up to 50% of sound. Our acoustic studio doors pack solid laminated cores, Mass-Loaded Vinyl, triple perimeter compression seals, and automatic drop-down floor sweeps.",
        indianContext:
          "Prevents sound bleed between apartment living rooms and adjacent home theatres or late-night recording rooms.",
        pros: [
          "Heavy multi-hinge solid core blocks voice and mid-bass transmission",
          "Automatic drop seal engages flush with the floor only when closed",
          "Wrapped in matching acoustic felt or wood veneer",
        ],
        cons: [
          "Substantially heavier than hollow flush doorsâ€”requires 4 heavy-duty SS ball-bearing hinges",
          "Needs firm latching compression pressure to engage perimeter gaskets",
        ],
        nuformTip:
          "For ultra-critical recording rooms, install a double-door airlock vestibule or twin back-to-back acoustic doors.",
        consultationTopic: "Soundproofing & Acoustic Isolation",
      },
      {
        id: "home-theatre-acoustics",
        number: "04",
        title: "Dolby Atmos Home Theatre Acoustic Suites",
        tagline: "Corner Bass Traps Â· Fluted Timber Diffusers",
        bestFor: "Private Villa Cinemas, Media Lounges & Hi-Fi Rooms",
        specsLabel: "MLV + Rockwool + Fabric Track + Starlight Ceiling",
        performanceRating: "THX / Atmos Calibrated",
        turnaround: "21â€“30 Days",
        image: "/images/luxury_home_theatre.webp",
        overview:
          "Full-room acoustic isolation and treatment integrating vertical fluted wood diffusers, concealed corner bass traps, fabric-wrapped absorption walls, and floating tiered seating risers.",
        indianContext:
          "Lets families enjoy reference-level cinema volume past midnight without disturbing neighbors or sleeping elders.",
        pros: [
          "Delivers tight, punchy bass and razor-sharp dialogue clarity",
          "Hides front L/C/R speakers and subwoofers behind acoustically transparent fabric",
          "Turns basements or spare bedrooms into true 4K Dolby Atmos cinemas",
        ],
        cons: [
          "Highest investment tier due to multi-stage isolation + AV calibration",
          "Needs coordinated pre-wiring before acoustic wall framing closes",
        ],
        nuformTip:
          "Always place thick broadband bass traps in all four vertical room cornersâ€”that's where muddy low-frequency boom builds up most.",
        consultationTopic: "Home Theatre Design & Setup",
      },
    ],
  },

  "acp-cladding": {
    slug: "acp-cladding",
    eyebrow: "EXTERIOR FACADE & COMPOSITE PANELING",
    titleLine1: "ACP Cladding &",
    titleHighlight: "Facade Engineering",
    subtitle:
      "Fire-retardant PVDF Aluminium Composite Panel cladding, parametric elevation grids, structural glazing integration, and backlit 3D storefront facades built for Indian heat and monsoon rains.",
    heroCardEyebrow: "NÃœFORM FACADE ENGINEERING",
    heroCardTitle: "UV-Shielded Weatherproof Elevations",
    standards: [
      {
        title: "4mm Virgin FR-Grade PVDF Panels",
        desc: "0.5mm aluminium skins with Fire-Retardant mineral cores and Kynar 500 PVDF fade-proof coatings.",
      },
      {
        title: "Precision MS / Aluminium Sub-Frame",
        desc: "Galvanized box-section grid anchored with Fischer structural fasteners and thermal expansion joints.",
      },
      {
        title: "Dow Corning Weatherproofing",
        desc: "Neutral-cure structural silicone grouting engineered to resist intense UV exposure and heavy monsoon rain.",
      },
    ],
    consultationDefault: "ACP Cladding",
    ctaTitle: "Give Your Building an Iconic Exterior Envelope",
    ctaDesc:
      "Book an elevation measurement & 3D facade mockup for your villa, commercial showroom, cafe, or corporate building.",
    variants: [
      {
        id: "commercial-storefront",
        number: "01",
        title: "Commercial Storefront ACP Cladding",
        tagline: "High-Gloss Brand Colors Â· Seamless Groove Joints",
        bestFor: "Cafes, Retail Flagships, Banks & Showrooms",
        specsLabel: "4mm PVDF ACP Â· 12mm Groove Silicone Joints",
        performanceRating: "20-Year Color Fastness",
        turnaround: "10â€“15 Days",
        image: "/images/acp_cladding/IMG_2804.webp",
        overview:
          "CNC V-grooved and folded Aluminium Composite Panels wrap tired masonry columns and shopfront fascias in vibrant, razor-straight architectural planes with crisp weather-sealed joints.",
        indianContext:
          "Instantly transforms commercial storefronts on busy Indian high streetsâ€”resisting dust, exhaust stains, and blazing tropical sun.",
        pros: [
          "Dramatic instant curb-appeal makeover without heavy civil demolition",
          "Wipes clean effortlessly with mild soap and water",
          "Conceals tangled exterior electrical cables and shutter boxes neatly",
        ],
        cons: [
          "Low-grade PE-coated panels fade outdoorsâ€”must insist on PVDF exterior coating",
          "Sharp folded corners require experienced CNC routing & fabrication",
        ],
        nuformTip:
          "Always specify 4mm thickness with 0.50mm aluminium skin and PVDF coating for exterior elevations so panels stay dead-flat without oil-canning.",
        consultationTopic: "ACP Cladding",
      },
      {
        id: "acp-3d-signage",
        number: "02",
        title: "ACP Facades With 3D Backlit Channel Signage",
        tagline: "Integrated Brand Elevation Â· Samsung LED Modules",
        bestFor: "Restaurants, Clinics, Corporate HQs & Retail Chains",
        specsLabel: "FR-Grade ACP + Laser-Cut Acrylic & SS Letters",
        performanceRating: "IP67 Weatherproof LED",
        turnaround: "12â€“16 Days",
        image: "/images/acp_cladding/IMG_20260419_070131.webp",
        overview:
          "Pairs custom dual-tone matte/textured ACP facade cladding and soffit canopies with precision laser-cut 3D acrylic, brass, or stainless-steel illuminated channel letters.",
        indianContext:
          "Delivers single-vendor accountability so electrical drivers, concealed conduits, canopy lighting, and brand signage align cleanly.",
        pros: [
          "Unified architectural look where signage power supplies hide inside the ACP frame",
          "High night-time street legibility with low-wattage IP67 LEDs",
          "Weather-sealed canopy soffits protect customers during rain",
        ],
        cons: [
          "LED power drivers should be placed behind an accessible service panel",
          "Requires municipal signage dimension compliance on main roads",
        ],
        nuformTip:
          "Hide waterproof MeanWell LED drivers inside a hinged side soffit trap on the ACP canopy for effortless future servicing.",
        consultationTopic: "Architectural Sign Boards",
      },
      {
        id: "acp-glass-combo",
        number: "03",
        title: "ACP + Frameless Glass & Curtain Wall Systems",
        tagline: "Dual-Material Modernity Â· Structural Silicone Seals",
        bestFor: "Commercial Plazas, Offices & Contemporary Residences",
        specsLabel: "ACP Framing + 12mm Toughened / DGU Glazing",
        performanceRating: "Thermal & Acoustic Shield",
        turnaround: "15â€“21 Days",
        image: "/images/acp_cladding/IMG_2802.webp",
        overview:
          "Combines solid metallic or textured ACP bands with expansive floor-to-ceiling toughened glass bays, balancing thermal insulation with bright interior visibility.",
        indianContext:
          "Reduces solar heat load compared to all-glass elevations while maintaining a bold contemporary commercial presence.",
        pros: [
          "Optimal balance of daylight glazing and insulated opaque facade zones",
          "Protects building columns and beams from dampness and monsoon seepage",
          "Clean transitions using matching powder-coated aluminium flashings",
        ],
        cons: [
          "Requires strict plumb/laser alignment between glass channels and ACP trays",
          "Needs neutral-cure non-staining silicone around glass-to-ACP junctions",
        ],
        nuformTip:
          "Use neutral-cure weatherproofing silicone (never acidic acetoxy silicone) so panel edges and glass reflections stay free of streaking.",
        consultationTopic: "Glazing & Glass Facades",
      },
      {
        id: "parametric-concrete-acp",
        number: "04",
        title: "Textured Concrete, Wood & Metallic Grid Panels",
        tagline: "Natural Stone & Timber Aesthetics Â· Zero Porosity",
        bestFor: "Luxury Villas, Boutique Hotels & Double-Height Lobbies",
        specsLabel: "Stone / Timber / Brushed Zinc Finish ACP & HPL",
        performanceRating: "Fire-Retardant Core",
        turnaround: "12â€“18 Days",
        image: "/images/urban_loft.webp",
        overview:
          "Modern architectural ACP and High-Pressure Laminate (HPL) lines replicate raw architectural concrete, corten steel, walnut timber, and brushed titanium at a fraction of stone weight.",
        indianContext:
          "Eliminates efflorescence, moss staining, and heavy dead-load issues common with natural sandstone or exterior wood cladding in humid climates.",
        pros: [
          "Lightweight (approx. 5.5 kg/mÂ²) â€” puts minimal structural load on walls",
          "Zero moss growth, cracks, or annual wood-polishing costs",
          "Can wrap exterior pillars, soffits, and interior double-height lobbies alike",
        ],
        cons: [
          "CNC-cut parametric perforated patterns require extra edge sealing",
          "Slightly higher sheet cost for realistic embossed timber/stone textures",
        ],
        nuformTip:
          "Alternate matte dark graphite ACP trays with warm teak-textured HPL bands to give modern Chennai villas timeless warmth.",
        consultationTopic: "ACP Cladding",
      },
    ],
  },

  "pvc-upvc-works": {
    slug: "pvc-upvc-works",
    eyebrow: "WEATHERPROOF uPVC FENESTRATION & PVC SYSTEMS",
    titleLine1: "PVC & uPVC",
    titleHighlight: "Architectural Works",
    subtitle:
      "Multi-chamber steel-reinforced uPVC windows and balcony doors, 100% waterproof PVC modular cabinetry, and fluted WPC/PVC wall & ceiling louvers engineered against termites and humidity.",
    heroCardEyebrow: "NÃœFORM uPVC & WPC STANDARDS",
    heroCardTitle: "Termite-Proof Â· Acoustic Â· Monsoon-Sealed",
    standards: [
      {
        title: "Galvanized Steel-Reinforced Profiles",
        desc: "Lead-free multi-chamber uPVC frames reinforced internally with 1.5mmâ€“2.0mm GI steel channels.",
      },
      {
        title: "Fusion-Welded Leak-Proof Corners",
        desc: "Heat-welded miter corners eliminate water seepage and cold/hot air drafts completely.",
      },
      {
        title: "100% Termite & Moisture Immunity",
        desc: "High-density PVC foam boards and WPC louvers never swell, rot, or attract termites.",
      },
    ],
    consultationDefault: "PVC & uPVC Works",
    ctaTitle: "Protect Your Home Against Heat, Noise & Termites",
    ctaDesc:
      "Schedule an on-site measurement for acoustic uPVC windows, waterproof PVC vanities, or fluted WPC wall paneling.",
    variants: [
      {
        id: "upvc-windows",
        number: "01",
        title: "Multi-Chamber uPVC Sliding & Casement Windows",
        tagline: "Thermal Insulation Â· Fusion-Welded Acoustic Seals",
        bestFor: "Apartments, Villas, Bedrooms & Coastal Homes",
        specsLabel: "Lead-Free uPVC Â· GI Reinforced Â· 5â€“24mm Glass",
        performanceRating: "30â€“40 dB Noise Drop",
        turnaround: "10â€“15 Days",
        image: "/images/services/pvc-upvc.webp",
        overview:
          "Multi-chambered unplasticized PVC profiles reinforced internally with galvanized steel resist UV yellowing, monsoon leaks, and summer heat conduction far better than bare single-glass windows.",
        indianContext:
          "Ideal for Chennai apartments facing busy roads or coastal windsâ€”blocking traffic noise, monsoon seepage, and dust while cutting AC bills.",
        pros: [
          "Fusion-welded corners create a 100% watertight & airtight perimeter",
          "Superior thermal insulation over non-thermal aluminium frames",
          "100% termite-proof, rust-proof, and never needs repainting",
        ],
        cons: [
          "Slightly thicker frame sightlines than ultra-slim architectural aluminium",
          "Very tall spans (> 8.5 ft) require heavy-duty villa series profiles",
        ],
        nuformTip:
          "Choose laminated wood-grain or anthracite grey exterior-foiled uPVC with built-in sliding pleated mosquito mesh tracks.",
        consultationTopic: "PVC & uPVC Works",
      },
      {
        id: "pvc-kitchen-vanity",
        number: "02",
        title: "Waterproof PVC Foam Board Kitchens & Vanities",
        tagline: "Zero Swelling Â· 100% Termite & Borer Proof",
        bestFor: "Ground-Floor Homes, Damp Wet Kitchens & Bathroom Vanities",
        specsLabel: "18mm High-Density Rigid PVC / WPC Board",
        performanceRating: "100% Waterproof Core",
        turnaround: "14â€“20 Days",
        image: "/images/Kitchen/IMG_20251206_111724.webp",
        overview:
          "Engineered from high-density rigid PVC/WPC foam boards, these modular under-sink cabinets, utility cupboards, and bathroom vanities stay completely unaffected even by direct water leaks.",
        indianContext:
          "Essential for ground-floor residences, rental properties, and damp wet-kitchen sink zones prone to termite attack or plumbing moisture.",
        pros: [
          "Zero swelling, delamination, or fungal decay even in flooded sink cabinets",
          "Completely immune to termites and wood borers without chemical treatments",
          "Can be finished in sleek acrylic, PU lacquer, or matte laminates",
        ],
        cons: [
          "Low-density cheap PVC boards have weak screw-holdingâ€”must use high-density (>0.65 g/cmÂ³) WPC/PVC",
          "Not suited for unsupported extra-wide heavy stone spans without bracing",
        ],
        nuformTip:
          "Even if you build your main kitchen in marine plywood, specify high-density WPC/PVC specifically for the under-sink carcass and bathroom vanities.",
        consultationTopic: "PVC & uPVC Works",
      },
      {
        id: "wpc-fluted-louvers",
        number: "03",
        title: "Fluted WPC & PVC Wall & Ceiling Louvers",
        tagline: "Warm Timber Textures Â· Instant Dry Installation",
        bestFor: "TV Walls, Living Feature Walls, Ceilings & Salons",
        specsLabel: "8ftâ€“9.5ft Interlocking WPC Fluted Profiles",
        performanceRating: "Zero Polishing Needed",
        turnaround: "3â€“5 Days",
        image: "/images/Falls_ceiling/IMG_20260427_112310.webp",
        overview:
          "Interlocking Wood-Plastic Composite (WPC) and high-grade PVC fluted louver panels deliver rich oak, teak, and charcoal ribbed wall textures with rapid clip-on installation.",
        indianContext:
          "Covers uneven walls or damp-prone ground-floor plaster cleanly in days without messy sanding, polishing, or veneer odor.",
        pros: [
          "Rapid 3â€“5 day clean installation directly over existing walls",
          "Termite-proof, washable, and resistant to damp wall patches",
          "Wide palette of walnut, oak, marble, and matte charcoal flutes",
        ],
        cons: [
          "Visible vertical repeat seams if not matched carefully at corners",
          "Must keep away from direct open gas flames behind stoves",
        ],
        nuformTip:
          "Pair warm walnut WPC fluted louvers with a recessed 3000K LED profile strip along the top pelmet to accentuate the 3D shadow ribs.",
        consultationTopic: "PVC & uPVC Works",
      },
      {
        id: "upvc-balcony-french",
        number: "04",
        title: "Double-Glazed uPVC Balcony & French Doors",
        tagline: "Multi-Point Security Locks Â· Sound-Insulated Glass",
        bestFor: "Balconies, Terrace Doors & Garden Sit-Outs",
        specsLabel: "Toughened / DGU Glass Â· Heavy Duty Hinges",
        performanceRating: "Cyclone & Wind Rated",
        turnaround: "12â€“16 Days",
        image: "/images/smart_home.webp",
        overview:
          "Heavy-duty steel-reinforced uPVC French casement and lift-and-slide balcony doors seal bedrooms and lounges tightly against monsoon gusts and outdoor noise.",
        indianContext:
          "Keeps high-rise bedroom balconies whisper-quiet and dust-free during summer storms and city traffic peaks.",
        pros: [
          "Multi-point mushroom-cam locking provides enhanced forced-entry security",
          "Accommodates 24mm double-glazed sound-control glass effortlessly",
          "Smooth zero-corrosion operation in coastal cities",
        ],
        cons: [
          "Requires sturdy concrete/brick sill and lintel fixing points",
          "Dark exterior foils cost slightly more than classic white uPVC",
        ],
        nuformTip:
          "Order 6+12+6mm laminated-DGU glass inside uPVC balcony sliders for bedrooms overlooking busy arterial roads.",
        consultationTopic: "PVC & uPVC Works",
      },
      {
        id: "upvc-bath-doors",
        number: "05",
        title: "Waterproof uPVC Bathroom & Utility Doors",
        tagline: "Zero Warping Â· Rot-Free Lifetime Frame & Shutter",
        bestFor: "Bathrooms, Utility Areas, Store Rooms & Terraces",
        specsLabel: "60mm uPVC Frame + Insulated Panel / Frosted Glass",
        performanceRating: "100% Wet-Area Safe",
        turnaround: "5â€“7 Days",
        image: "/images/cat_bathroom.webp",
        overview:
          "Unlike wooden bathroom doors that swell, peel, and stick at the bottom within two monsoons, rigid uPVC door frames and solid insulated panels stay crisp and smooth permanently.",
        indianContext:
          "Ideal replacement or new-build solution for every wet bathroom and washing utility door in Indian homes.",
        pros: [
          "Never swells, jams, or peels at the bottom threshold from mopping water",
          "Includes frosted toughened glass inserts or solid wood-finish panels",
          "Quick 1-day site installation per door with silicone perimeter sealing",
        ],
        cons: [
          "Standard white frames look utilitarian unless upgraded to wood-grain/anthracite finishes",
          "Door closer mounting requires internal GI-reinforced frame alignment",
        ],
        nuformTip:
          "Upgrade from hollow white PVC bath doors to steel-reinforced uPVC doors with frosted toughened glass and matte black lever handles.",
        consultationTopic: "PVC & uPVC Works",
      },
    ],
  },
};

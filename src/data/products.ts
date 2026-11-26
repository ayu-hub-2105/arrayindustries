export type ProductCategory = 'all' | 'surface-care' | 'adhesive-removal' | 'panel-resin';

export interface ProductSpec {
  id: string;
  index: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  tagline: string;
  credential: string;
  packSummary: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  whatsappPhone: string;
  whatsappMessage: string;
  formulaAttributes: string[];
  compatibleSurfaces?: string[];
  packOptions: string[];
  directions: {
    step: string;
    title: string;
    detail: string;
  }[];
  safetyNotes: string[];
  faqs: {
    q: string;
    a: string;
  }[];
}

export interface SolutionApplication {
  id: string;
  index: string;
  sector: string;
  title: string;
  description: string;
  surfaces: string;
  productId: string;
  productName: string;
}

export const PRODUCT_CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Formulations' },
  { id: 'surface-care', label: 'Laminate Cleaning' },
  { id: 'adhesive-removal', label: 'Adhesive Removal' },
  { id: 'panel-resin', label: 'Panel & Resin Tech' },
];

export const PRODUCTS: ProductSpec[] = [
  {
    id: 'lamiclean',
    index: '01',
    name: 'Lamiclean',
    category: 'surface-care',
    categoryLabel: 'Surface Cleaning · The Perfect Shine',
    tagline: 'Advance Formula Laminate & Furniture Cleaner',
    credential: 'ILMA Approved · 100% Made in India · Trusted Since 2013',
    packSummary: '500 ml Retail · 2L–50L Industrial',
    shortDescription:
      "India's flagship dedicated laminate cleaner engineered to lift industrial gum, protective-film residue, ink, oils, and paint spots while restoring original surface shine.",
    fullDescription:
      'Lamiclean (The Perfect Shine) is a detergent-free, advance-formula surface cleaner purpose-built for architectural laminates and engineered furniture. Unlike generic household solvents that haze or strip protective topcoats, Lamiclean safely dissolves protective film adhesives on high-gloss sheets, masking tape marks, oil stains, and site dirt without dulling or degrading the finish.',
    image: '/assets/aistudio/image_0f045cc1.png',
    imageAlt: 'Lamiclean The Perfect Shine 500ml advanced formula furniture and laminate cleaner with non-scratch scrubber',
    whatsappPhone: '919638364848',
    whatsappMessage: 'Hi Array Industries, I would like to enquire about Lamiclean.',
    formulaAttributes: [
      '100% Detergent-Free',
      'Non-Flammable',
      'Non-Toxic',
      '100% Recyclable Plastic',
    ],
    compatibleSurfaces: [
      'Textured Laminate',
      'Glossy Laminate',
      'Suede Finish',
      'Matte Laminate',
      'PVC Laminate',
      'Acrylic Laminate',
      'Metal / Gold / Silver / Copper Laminate',
      'Modular Kitchens',
      'Wooden Flooring',
      'Particle Board',
      'Wood Plastic Composite (WPC)',
      'Bakelite Sheet',
      'PVC Louvers',
      'Coated Hardware',
    ],
    packOptions: [
      '500 ml Spray Bottle (Retail Kit with Non-Scratch Scrubber & Glove)',
      '2L to 50L Industrial & Commercial Drums (Custom Order)',
    ],
    directions: [
      {
        step: '01',
        title: 'Spray Fine Mist',
        detail:
          'Apply Lamiclean evenly across the laminated surface. For hardened paint or polish spots, allow the area to soak for 5 minutes.',
      },
      {
        step: '02',
        title: 'Gentle Scrubbing',
        detail:
          'Lightly agitate the treated surface for 10 seconds using the complementary Non-Scratch Scrubber.',
      },
      {
        step: '03',
        title: 'Dry & Damp Wipe',
        detail:
          'Wipe clean with a dry cotton cloth, followed by a damp cloth to restore a streak-free, factory-new sheen.',
      },
    ],
    safetyNotes: [
      'Wear the complementary protective glove provided in the retail packaging kit; avoid prolonged bare-skin contact.',
      'Keep away from eyes, children, and direct heat sources; not safe for consumption.',
      'In case of direct eye or skin irritation, rinse thoroughly under running water.',
    ],
    faqs: [
      {
        q: 'What makes Lamiclean different from conventional cleaners?',
        a: "Lamiclean is India's first dedicated, detergent-free laminate cleaner approved by the Indian Laminate Manufacturer's Association (ILMA). Generic cleaners dull acrylic and high-gloss laminates over time; Lamiclean lifts industrial residues while maintaining the original sheen.",
      },
      {
        q: 'Can it remove sticky residue left after peeling protective film off high-gloss laminates?',
        a: 'Yes. Removing post-installation protective film adhesive cleanly—without micro-scratching or hazing—is one of Lamiclean’s signature industrial applications.',
      },
      {
        q: 'What bulk pack sizes are available for factories and showrooms?',
        a: 'Alongside the 500 ml retail spray bottle, commercial pack sizes from 2L up to 50L are manufactured on a custom-order basis.',
      },
    ],
  },
  {
    id: 'bond-clean',
    index: '02',
    name: 'Bond Clean',
    category: 'adhesive-removal',
    categoryLabel: 'Adhesive Removal',
    tagline: 'Dual-Action Adhesive Mark Remover & Cleaner Kit',
    credential: 'Step-1 & Step-2 System · Clean the Bond Not the Beauty',
    packSummary: '100 ml + 150 ml Complete Kit',
    shortDescription:
      'Engineered around the principle "Clean the Bond Not the Beauty." A two-step chemistry kit that breaks down stubborn industrial glues and tape bonds on premium furniture.',
    fullDescription:
      'Bond Clean pairs a targeted Step-1 Bond Remover with a neutralizing Step-2 Bond Cleaner to eliminate cured adhesive spots, masking tape stains, and fabrication glue marks from high-gloss laminates, acrylics, natural veneers, and coated hardware without discoloration or gloss loss.',
    image: '/assets/aistudio/image_e0dba58f.png',
    imageAlt: 'Bond Clean Step-1 and Step-2 professional adhesive mark remover and cleaner dual action kit',
    whatsappPhone: '919638364848',
    whatsappMessage: 'Hi Array Industries, I would like to enquire about Bond Clean Dual Action Kit.',
    formulaAttributes: [
      'Acid-Free Formula',
      'Non-Flammable',
      'Non-Poisonous',
      '100% Detergent-Free',
      '100% Recycled Plastic',
    ],
    compatibleSurfaces: [
      'High-Gloss & Acrylic Laminates',
      'Textured & Suede Laminates',
      'Natural Veneers & Polished Furniture',
      'PVC Laminates & Louvers',
      'Modular Kitchens & Wooden Flooring',
      'Bakelite & WPC Panels',
      'Metal Laminates & Coated Hardware',
    ],
    packOptions: [
      'Complete Kit: Step-1 Spray (100 ml) + Step-2 Spray (150 ml) + Non-Scratch Scrubber + Microfiber Cloth + 2 Protective Gloves',
    ],
    directions: [
      {
        step: '01',
        title: 'Apply Step-1 Remover',
        detail: 'Spray Bond Clean Step-1 directly onto the stubborn adhesive mark or glue residue.',
      },
      {
        step: '02',
        title: '10-Second Non-Scratch Scrub',
        detail: 'Gently work the area for 10 seconds with the included Non-Scratch Scrubber, then wipe with the microfiber cloth.',
      },
      {
        step: '03',
        title: 'Finish with Step-2 Cleaner',
        detail: 'Mist Bond Clean Step-2 over the area and wipe clean with the microfiber cloth for a streak-free finish.',
      },
    ],
    safetyNotes: [
      'Always wear the provided protective gloves during application; avoid bare-skin and eye contact.',
      'Store in a cool, dry place away from direct sunlight, heat, and children.',
      'Rinse affected skin or eyes under running water if irritation occurs.',
    ],
    faqs: [
      {
        q: 'Why does Bond Clean use two separate steps?',
        a: 'Step-1 specifically targets and softens cured industrial bonding agents and adhesives, while Step-2 lifts the dissolved film and restores the original surface clarity.',
      },
      {
        q: 'Is Bond Clean safe on high-gloss acrylics and delicate veneers?',
        a: 'Yes. Its acid-free, non-flammable, and detergent-free formulation cleans the bond without etching or dulling sensitive decorative surfaces.',
      },
      {
        q: 'What comes inside every retail kit?',
        a: 'Every kit includes 100 ml Step-1 Spray, 150 ml Step-2 Spray, 1 Non-Scratch Scrubber, 1 Microfiber Cloth, and 2 Protective Gloves.',
      },
    ],
  },
  {
    id: 'fire-guard',
    index: '03',
    name: 'Fire Guard',
    category: 'panel-resin',
    categoryLabel: 'Panel Protection',
    tagline: 'Integrated Fire-Retardant Resin Additive for Wood Panels',
    credential: 'Non-Toxic · Factory & Post-Production',
    packSummary: '5% Resin Blend Ratio · Industrial Drums & Pails',
    shortDescription:
      'Specialized liquid fire-retardant resin additive engineered for plywood and particle board manufacturing to enhance flame resistance while preserving natural wood integrity.',
    fullDescription:
      'Fire Guard integrates cleanly into industrial wood-panel manufacturing lines as well as post-production surface treatments. Formulated for deep fiber penetration, it elevates fire-resistance performance across plywood and particle boards using a non-toxic liquid system.',
    image: '/assets/aistudio/image_f9c84cc2.png',
    imageAlt: 'Fire Guard integrated fire retardant resin additive industrial drum and pails for plywood and particle board',
    whatsappPhone: '919638364848',
    whatsappMessage: 'Hi Array Industries, I would like to enquire about Fire Guard for plywood and particle board.',
    formulaAttributes: [
      'Non-Toxic Formulation',
      'Deep Fiber Penetration',
      'Preserves Natural Wood Properties',
      'Manufactured in India',
    ],
    compatibleSurfaces: [
      'Commercial & Structural Plywood',
      'Particle Board Panels',
      'Post-Production Wooden Materials',
    ],
    packOptions: [
      'Industrial Liquid Pails & Bulk Factory Drums (Custom Order)',
    ],
    directions: [
      {
        step: '01',
        title: 'Measure 5% by Weight',
        detail: 'Accurately weigh Fire Guard at 5% by weight relative to your resin batch.',
      },
      {
        step: '02',
        title: 'Blend Evenly with Resin',
        detail: 'Mix the liquid formulation homogeneously into resins prior to panel pressing or surface treatment.',
      },
      {
        step: '03',
        title: 'Standard Processing',
        detail: 'Proceed with factory pressing or post-production application following standard plant safety guidelines.',
      },
    ],
    safetyNotes: [
      'Non-toxic formulation designed to maintain natural wood strength and appearance.',
      'Follow standard industrial handling and resin-mixing procedures during plant integration.',
    ],
    faqs: [
      {
        q: 'What is the recommended dosage for plywood manufacturing?',
        a: 'Measure Fire Guard at 5% by weight and blend evenly into the resin mixture before panel processing.',
      },
      {
        q: 'Can Fire Guard only be applied during factory manufacturing?',
        a: 'No. Its liquid formulation allows deep penetration and supports both in-line resin blending during manufacturing and post-production surface treatment.',
      },
    ],
  },
  {
    id: 'insta-resin',
    index: '04',
    name: 'Insta Resin Powder',
    category: 'panel-resin',
    categoryLabel: 'Resin Engineering',
    tagline: 'International Standard E0 & E1 Grade Instant Powdered Resin',
    credential: 'PF / MUF / UF Grades · 200 Mesh · 12-Month Shelf Life',
    packSummary: '25 kg Bag · 1:1 Water Mix',
    shortDescription:
      'Ultra-fine 200-mesh powdered resin technology (PF, MUF & UF) that converts into fresh industrial resin on demand when mixed with water—eliminating liquid drum decay.',
    fullDescription:
      'Insta Resin Powder liberates plywood, particle board, door, and decorative veneer manufacturers from 220 kg liquid resin drums and 5–7 day storage decay. Available in PF (Phenol Formaldehyde), MUF (Melamine Urea Formaldehyde), and UF (Urea Formaldehyde) grades, its 200-mesh particles dissolve rapidly in water, absorb 1–2% excess core veneer moisture, and prevent face veneer glue bleed-through.',
    image: '/assets/aistudio/image_4622cbec.png',
    imageAlt: 'Insta Resin Powder PF, MUF, and UF E0 and E1 grade pouches and powder comparison for plywood and veneer mills',
    whatsappPhone: '919322286098',
    whatsappMessage: 'Hi Array Industries, I am interested in enquiring about Insta Resin Powder.',
    formulaAttributes: [
      'International E0 & E1 Standard',
      '200 Mesh Superfine Particles',
      'Zero Glue Wastage',
      'Urea Compliance Advantage',
      '100% Recyclable 25 kg Bag',
    ],
    compatibleSurfaces: [
      'Commercial Plywood (UF Grade)',
      'Moisture-Resistant & Decorative Veneers (MUF Grade)',
      'Marine-Grade Plywood & Doors (PF Grade)',
    ],
    packOptions: [
      '25 kg Recyclable Bag — UF Powder Grade',
      '25 kg Recyclable Bag — MUF Powder Grade',
      '25 kg Recyclable Bag — PF Powder Grade',
    ],
    directions: [
      {
        step: '01',
        title: '1:1 Water Ratio by Weight',
        detail: 'Add clean water equal to the exact weight of Insta Resin powder (1:1 ratio).',
      },
      {
        step: '02',
        title: '20-Minute Glue Agitation',
        detail: 'Agitate thoroughly for 20 minutes inside a standard industrial glue mixer until uniform.',
      },
      {
        step: '03',
        title: 'Extender Blend & Press',
        detail: 'Add extender (Maida) per regular factory practice and apply fresh resin immediately.',
      },
    ],
    safetyNotes: [
      'Eliminates urea-related legal compliance concerns inside factory premises.',
      'Store sealed 25 kg bags in dry warehouse conditions for a full 12-month shelf life.',
    ],
    faqs: [
      {
        q: 'How does Insta Resin eliminate liquid resin procurement losses?',
        a: 'Liquid resin must be consumed within 5–7 days and forces 220 kg drum purchases, causing heavy losses during plant breakdowns. Insta Resin lasts 12 months in 25 kg bags so you mix only the exact daily batch required.',
      },
      {
        q: 'Can factories profitably accept small 30–50 piece Marine Grade (PF) orders?',
        a: 'Yes. Insta Resin PF Powder lets manufacturers mix exact small-batch 100% PF Grade resin on demand without wasting an entire 220 kg liquid drum.',
      },
      {
        q: 'Why does 200-mesh particle fineness matter on decorative veneers?',
        a: 'Ultra-fine 200-mesh particles settle cleanly into core and face veneer veins, absorb 1–2% excess moisture in core veneers, and stop glue penetration or staining on delicate face veneers.',
      },
    ],
  },
];

export const SOLUTIONS: SolutionApplication[] = [
  {
    id: 'laminate-care',
    index: '01',
    sector: 'Architectural Surfaces & Kitchens',
    title: 'Post-Installation Laminate & Acrylic Restoration',
    description:
      'Peeling protective films off high-gloss acrylic and decorative laminates often leaves stubborn adhesive haze, marker ink, and workshop dust. Lamiclean lifts every trace without micro-scratching or dulling reflective topcoats.',
    surfaces: 'High-Gloss · Suede · Matte · PVC · Acrylic · Metallic Laminates · PVC Louvers',
    productId: 'lamiclean',
    productName: 'Lamiclean',
  },
  {
    id: 'furniture-finishing',
    index: '02',
    sector: 'Joinery & Modular Furniture',
    title: 'Targeted Bond & Cured Glue Stain Removal',
    description:
      'During edge-banding and cabinetry assembly, cured adhesives and masking tape residues mar finished veneers and coated hardware. Bond Clean’s Step-1 and Step-2 system dissolves the bond cleanly while leaving the substrate untouched.',
    surfaces: 'Veneers · Polished Furniture · Bakelite · WPC · Coated Hardware',
    productId: 'bond-clean',
    productName: 'Bond Clean',
  },
  {
    id: 'fire-retardant-panels',
    index: '03',
    sector: 'Plywood & Particle Board Mills',
    title: 'In-Line & Post-Production Flame Resistance',
    description:
      'Modern commercial interiors demand elevated fire safety across structural timber panels. Blending 5% Fire Guard by weight into manufacturing resins—or applying post-production—delivers deep non-toxic protection.',
    surfaces: 'Structural Plywood · Commercial Boards · Particle Board Panels',
    productId: 'fire-guard',
    productName: 'Fire Guard',
  },
  {
    id: 'fresh-resin-lines',
    index: '04',
    sector: 'Doors & Marine Plywood Manufacturing',
    title: 'On-Demand E0 / E1 Resin Without Drum Decay',
    description:
      'Small runs of 30–50 Marine-Grade PF doors or decorative MUF panels no longer require committing to perishable 220 kg liquid resin drums. Mix Insta Resin 1:1 with water for fresh, non-staining production batches.',
    surfaces: 'UF Commercial · MUF Decorative Veneer · PF Marine Plywood & Doors',
    productId: 'insta-resin',
    productName: 'Insta Resin Powder',
  },
];

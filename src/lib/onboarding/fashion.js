// Fashion onboarding flow — labels, designers, collections, accessories, footwear.

export const SECTIONS = [
  { id: "basics",    title: "Brand Basics",       short: "Basics" },
  { id: "collection",title: "Collection & Audience", short: "Collection" },
  { id: "brand-core",title: "Brand Personality",  short: "Core" },
  { id: "brand-dir", title: "Brand Direction",    short: "Direction" },
  { id: "palette",   title: "Color Palette",      short: "Colors" },
  { id: "fonts",     title: "Typography",         short: "Fonts" },
  { id: "visual",    title: "Visual Identity",    short: "Visual" },
  { id: "logo",      title: "Logo",               short: "Logo" },
  { id: "review",    title: "Review",             short: "Review" },
];

const CATEGORIES = [
  { id: "womens",       title: "Womenswear",     desc: "Ready-to-wear or specialty for women" },
  { id: "mens",         title: "Menswear",       desc: "Ready-to-wear or specialty for men" },
  { id: "unisex",       title: "Unisex",         desc: "Genderless, category-agnostic" },
  { id: "kids",         title: "Kids & Family",  desc: "Children, baby, or family lines" },
  { id: "accessories",  title: "Accessories",    desc: "Bags, jewelry, small leather, hats" },
  { id: "footwear",     title: "Footwear",       desc: "Sneakers, boots, or specialty shoes" },
  { id: "sustainable",  title: "Sustainable",    desc: "Circular, upcycled, or eco-first" },
  { id: "other",        title: "Other",          desc: "Something not listed here" },
];

const SEGMENTS = [
  { id: "streetwear",   title: "Streetwear" },
  { id: "contemporary", title: "Contemporary" },
  { id: "luxury",       title: "Luxury" },
  { id: "emerging",     title: "Emerging Designer" },
  { id: "athleisure",   title: "Athleisure" },
  { id: "heritage",     title: "Heritage" },
];

const PRODUCTION_MODEL = [
  "Ready-to-Wear", "Limited Drops", "Made-to-Order",
  "Bespoke", "Capsule Collections", "Seasonal Collections",
  "Wholesale", "DTC / Ecom",
];

const AUDIENCES = [
  "Gen Z", "Millennials", "Gen X", "Trendsetters",
  "Editors & Press", "Collectors", "Everyday Wearers", "Athletes",
  "Creatives", "Stylists", "Sustainable Shoppers", "Luxury Buyers",
];

const PRICE_TIERS = [
  { id: "accessible", title: "Accessible" },
  { id: "premium",    title: "Premium" },
  { id: "luxury",     title: "Luxury" },
  { id: "ultra-luxury", title: "Ultra-Luxury" },
];

const AESTHETIC_TAGS = [
  "Minimal", "Editorial", "Streetwear", "Romantic",
  "Utility", "Avant-Garde", "Vintage", "Sporty",
  "Sculptural", "Handcrafted", "Bold Color", "Monochrome",
];

const BRAND_CORES = [
  {
    id: "aesthete", title: "The Aesthete", tagline: "Refined & Considered",
    quote: "Beauty in the smallest choices.",
    desc: "Considered elegance. Every seam, every serif, chosen. The brand that trusts restraint.",
    best: "Contemporary luxury, minimal atelier lines, editorial-first labels.",
  },
  {
    id: "icon", title: "The Icon", tagline: "Bold & Unmistakable",
    quote: "Made to be recognized.",
    desc: "Signature moves, signature silhouettes. Confident, category-defining, unmistakable.",
    best: "Heritage luxury, statement brands, high-recognition maisons.",
  },
  {
    id: "muse", title: "The Muse", tagline: "Poetic & Romantic",
    quote: "Softness has its own architecture.",
    desc: "Feminine, feminine-forward, or unabashedly romantic. Editorial storytelling in every drop.",
    best: "Bridal, occasion, romantic ready-to-wear, contemporary womenswear.",
  },
  {
    id: "rebel-fashion", title: "The Rebel", tagline: "Loud & Unruly",
    quote: "Rules were made for dry cleaning.",
    desc: "Streetwear energy, subculture cues, unapologetic point of view. The runway is the street.",
    best: "Streetwear, avant-garde, punk-heritage, provocative capsule brands.",
  },
  {
    id: "craftsman", title: "The Craftsman", tagline: "Made & Meant",
    quote: "Slow is a feature.",
    desc: "Hand-work, honest materials, and disciplined restraint. The brand that respects the maker.",
    best: "Bespoke tailoring, hand-made leather, artisan-first labels, sustainable makers.",
  },
  {
    id: "nomad-fashion", title: "The Nomad", tagline: "Traveled & Textured",
    quote: "Everywhere lives in the fabric.",
    desc: "Global influence, layered textures, considered utility. Well-traveled without cosplay.",
    best: "Utility-first, travel-forward, unisex heritage, textural sportswear.",
  },
];

const BRAND_DIRECTIONS = {
  aesthete: [
    { id: "aes-atelier",  title: "Atelier",       desc: "Museum-quiet, custom serifs, restraint." },
    { id: "aes-noir",     title: "Editorial Noir",desc: "Black & white, high contrast, cinematic." },
    { id: "aes-paper",    title: "Paper & Ink",   desc: "Uncoated stock, editorial layouts, calm." },
  ],
  icon: [
    { id: "ico-monogram", title: "Monogram",      desc: "Iconic mark, repeated pattern, unmistakable." },
    { id: "ico-classic",  title: "Modern Classic",desc: "Heritage codes, contemporary confidence." },
    { id: "ico-signature",title: "Signature",     desc: "Bold logotype, category-defining color." },
  ],
  muse: [
    { id: "mus-garden",   title: "Garden",        desc: "Florals, watercolors, hand-drawn detail." },
    { id: "mus-ballet",   title: "Ballet",        desc: "Airy, pastel, refined, weightless typography." },
    { id: "mus-editorial",title: "Editorial Muse",desc: "Magazine covers, painterly, dreamy." },
  ],
  "rebel-fashion": [
    { id: "reb-poster",   title: "Poster Wall",   desc: "Halftone, punk-flyer energy, high-contrast." },
    { id: "reb-hardware", title: "Hardware",      desc: "Utility, industrial, unpolished textures." },
    { id: "reb-neon-fs",  title: "Neon Streets",  desc: "Nightlife colors, subculture cues, loud." },
  ],
  craftsman: [
    { id: "crf-workshop", title: "The Workshop",  desc: "Tool-forward, honest materials, quiet pride." },
    { id: "crf-heritage", title: "Heritage",      desc: "Warm palettes, considered serifs, history." },
    { id: "crf-uncoated", title: "Uncoated",      desc: "Raw paper, understated marks, humility." },
  ],
  "nomad-fashion": [
    { id: "nmd-atlas",    title: "Atlas",         desc: "Cartography, layered typography, considered travel." },
    { id: "nmd-caravan",  title: "Caravan",       desc: "Earth tones, textiles, global influence." },
    { id: "nmd-utility",  title: "Utility",       desc: "Technical, tag-forward, function-first." },
  ],
};

const COLOR_PALETTES = [
  { id: "editorial-noir", name: "Editorial Noir", colors: ["#0A0A0A", "#F5F5F5", "#B00020", "#8B7A5B"], desc: "Black, cream, blood red, camel." },
  { id: "warm-neutrals",  name: "Warm Neutrals",  colors: ["#EFE7DA", "#A18267", "#5C4A3A", "#111111"], desc: "Sand, camel, walnut, ink." },
  { id: "bold-statement", name: "Bold Statement", colors: ["#111111", "#FF3B30", "#FFD500", "#FFFFFF"], desc: "Ink, red, yellow — poster energy." },
  { id: "botanical",      name: "Botanical",      colors: ["#0E3B2C", "#E8E0CE", "#C7A46C", "#111111"], desc: "Deep forest, oat, brass, ink." },
  { id: "muted-pastels",  name: "Muted Pastels",  colors: ["#F0DAD3", "#C9D3C0", "#DCD5E7", "#3C2E2A"], desc: "Blush, sage, lilac, chocolate." },
];

const FONT_PAIRS = [
  { id: "editorial-serif", name: "Editorial Serif", headline: "Fraunces",           body: "Inter",         sample: "Fashion week refinement." },
  { id: "fashion-grotesque", name: "Fashion Grotesque", headline: "Bricolage Grotesque", body: "Inter",     sample: "Contemporary confidence." },
  { id: "classic-didone",  name: "Classic Didone",   headline: "Playfair Display",   body: "Onest",         sample: "Timeless couture." },
  { id: "modern-sans",     name: "Modern Sans",      headline: "Space Grotesk",      body: "Onest",         sample: "Streetwear-adjacent, clean." },
  { id: "romantic-serif",  name: "Romantic Serif",   headline: "Instrument Serif",   body: "Lora",          sample: "Poetic, soft, editorial." },
];

const VISUAL_STYLES = [
  { id: "editorial-fashion", title: "Editorial Fashion", desc: "Magazine-worthy imagery, artful direction." },
  { id: "streetwear-graphic",title: "Streetwear Graphic",desc: "Bold graphics, loud typography, subculture." },
  { id: "minimal-luxury",    title: "Minimal Luxury",    desc: "Quiet type, considered whitespace, restraint." },
  { id: "retro",             title: "Retro / Archival",  desc: "Reference-forward, textured, curated nostalgia." },
  { id: "painterly",         title: "Painterly",         desc: "Hand-rendered, romantic, tactile imagery." },
];

const LOGO_DIRECTIONS = [
  { id: "wordmark",  title: "Wordmark",         desc: "Name-only, typographic mark." },
  { id: "monogram",  title: "Monogram",         desc: "Initial-based mark, endlessly repeatable." },
  { id: "emblem",    title: "Emblem / Seal",    desc: "Contained crest with heritage weight." },
  { id: "combo",     title: "Icon + Wordmark",  desc: "Signature symbol paired with the name." },
];

export const STEPS = [
  {
    id: "basics", section: "basics",
    heading: (a) => (a?.brandName ? `${a.brandName} Basics` : "Tell Us About the Label"),
    subtitle: () => "The essentials — who the label is, what it makes, and where it lives.",
    fields: [
      { id: "brandName",   label: "Brand Name",    type: "text", placeholder: "e.g., Studio Mira", required: true },
      { id: "category",    label: "Product Category", type: "single-tile", options: CATEGORIES, required: true },
      { id: "segment",     label: "Segment",       type: "single-pill", options: SEGMENTS, required: true },
      { id: "launchYear",  label: "Founded",       subLabel: "Optional", type: "text", placeholder: "e.g., 2021" },
      { id: "hqCity",      label: "Home City",     subLabel: "Optional", type: "text", placeholder: "e.g., Milan" },
    ],
  },
  {
    id: "collection", section: "collection",
    heading: () => "Collection & Audience",
    subtitle: () => "How the brand shows up in the world and who wears it.",
    fields: [
      {
        id: "productionModel", label: "Production Model", hint: "Select all that apply",
        type: "multi-pill", options: PRODUCTION_MODEL.map((p) => ({ id: p, title: p })),
        required: true, min: 1,
      },
      {
        id: "audiences", label: "Audience", hint: "Select all that apply",
        type: "multi-tile", compact: true,
        options: AUDIENCES.map((a) => ({ id: a, title: a })),
        required: true, min: 1,
      },
      { id: "priceTier",  label: "Price Positioning", type: "single-pill", options: PRICE_TIERS, required: true },
      {
        id: "aesthetics", label: "Aesthetic Tags", hint: "Select all that apply",
        type: "multi-pill", options: AESTHETIC_TAGS.map((a) => ({ id: a, title: a })),
        required: true, min: 1,
      },
    ],
  },
  {
    id: "brand-core", section: "brand-core",
    heading: () => "Choose Your Brand Personality",
    subtitle: () => "Pick the archetype that best expresses the label.",
    fields: [{ id: "brandCore", label: null, type: "single-tile", variant: "rich", options: BRAND_CORES, required: true }],
  },
  {
    id: "brand-dir", section: "brand-dir",
    heading: () => "Sub-Direction",
    subtitle: () => "Refine the personality with a specific direction.",
    fields: [
      {
        id: "brandDirection", label: null, type: "single-tile",
        options: (a) => BRAND_DIRECTIONS[a.brandCore?.id] || [],
        emptyState: { title: "No personality selected", message: "Please go back and pick a Brand Personality first." },
        required: true,
      },
    ],
  },
  { id: "palette", section: "palette", heading: () => "Color Palette", subtitle: () => "Colors that will carry the collection from lookbook to lining tag.",
    fields: [{ id: "palette", label: null, type: "palette-select", options: COLOR_PALETTES, required: true }] },
  { id: "fonts", section: "fonts", heading: () => "Typography", subtitle: () => "Pick a pairing that fits the collection's tone.",
    fields: [{ id: "fontPair", label: null, type: "font-select", options: FONT_PAIRS, required: true }] },
  {
    id: "visual", section: "visual",
    heading: () => "Visual Identity",
    subtitle: () => "The primary direction for campaigns and lookbooks.",
    fields: [
      { id: "visualStyle", label: null, type: "single-tile", options: VISUAL_STYLES, required: true },
      { id: "visualNotes", label: "Notes", subLabel: "Optional", type: "textarea", placeholder: "References, must-haves, or things to avoid…" },
    ],
  },
  {
    id: "logo", section: "logo",
    heading: () => "Logo",
    subtitle: () => "Pick a direction and share anything you already have.",
    fields: [
      { id: "logoDirection", label: "Direction", type: "single-tile", options: LOGO_DIRECTIONS, required: true },
      { id: "logoUpload",    label: "Existing logo", subLabel: "Optional", type: "logo-upload" },
      { id: "logoNotes",     label: "Notes", subLabel: "Optional", type: "textarea", placeholder: "Constraints, references, or history for the mark…" },
    ],
  },
  {
    id: "review", section: "review",
    heading: () => "Review",
    subtitle: () => "Confirm your answers before submitting.",
    fields: [{ id: "__review", type: "review" }],
  },
];

export const SUMMARY = [
  { section: "Basics", entries: [
    ["Brand Name", "brandName"],
    ["Category", "category"],
    ["Segment", "segment"],
    ["Founded", "launchYear"],
    ["Home City", "hqCity"],
  ]},
  { section: "Collection & Audience", entries: [
    ["Production Model", "productionModel"],
    ["Audience", "audiences"],
    ["Price Tier", "priceTier"],
    ["Aesthetic", "aesthetics"],
  ]},
  { section: "Brand Personality", entries: [["Archetype", "brandCore"]] },
  { section: "Brand Direction",   entries: [["Sub-Direction", "brandDirection"]] },
  { section: "Palette", entries: [["Palette", "palette"]] },
  { section: "Fonts",   entries: [["Font Pair", "fontPair"]] },
  { section: "Visual Identity", entries: [["Style", "visualStyle"], ["Notes", "visualNotes"]] },
  { section: "Logo", entries: [["Direction", "logoDirection"], ["Upload", "logoUpload"], ["Notes", "logoNotes"]] },
];

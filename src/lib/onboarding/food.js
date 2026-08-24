// Food onboarding flow — restaurants, cafés, food brands, catering, CPG.

export const SECTIONS = [
  { id: "basics",    title: "Business Basics",   short: "Basics" },
  { id: "audience",  title: "Audience & Vibe",   short: "Audience" },
  { id: "brand-core",title: "Brand Personality", short: "Core" },
  { id: "brand-dir", title: "Brand Direction",   short: "Direction" },
  { id: "palette",   title: "Color Palette",     short: "Colors" },
  { id: "fonts",     title: "Typography",        short: "Fonts" },
  { id: "visual",    title: "Visual Identity",   short: "Visual" },
  { id: "logo",      title: "Logo",              short: "Logo" },
  { id: "review",    title: "Review",            short: "Review" },
];

const BUSINESS_TYPES = [
  { id: "restaurant",   title: "Restaurant",      desc: "A single or multi-location dining concept" },
  { id: "cafe",         title: "Café / Coffee",   desc: "Coffee bar, tea house, or bakery-café" },
  { id: "bakery",       title: "Bakery",          desc: "Retail bakery, pâtisserie, or bread-first" },
  { id: "cpg",          title: "Food Product",    desc: "Packaged goods sold retail or DTC" },
  { id: "catering",     title: "Catering",        desc: "Events, corporate, or private catering" },
  { id: "food-truck",   title: "Food Truck",      desc: "Mobile kitchen or pop-up" },
  { id: "ghost",        title: "Ghost / Delivery",desc: "Delivery-only kitchen" },
  { id: "other",        title: "Other",           desc: "Something not listed here" },
];

const CUISINES = [
  { id: "italian",    title: "Italian" },
  { id: "japanese",   title: "Japanese" },
  { id: "mexican",    title: "Mexican" },
  { id: "american",   title: "American" },
  { id: "french",     title: "French" },
  { id: "med",        title: "Mediterranean" },
  { id: "asian-fusion",title: "Asian Fusion" },
  { id: "plant-based",title: "Plant-Based" },
  { id: "bbq",        title: "BBQ / Smokehouse" },
  { id: "other",      title: "Other" },
];

const LOCATION_COUNTS = [
  { id: "0", title: "Not open yet" },
  { id: "1", title: "1 location" },
  { id: "2-5", title: "2–5" },
  { id: "6-20", title: "6–20" },
  { id: "20+", title: "20+" },
];

const DINING_FORMATS = [
  "Dine-in", "Takeout", "Delivery", "Retail Shelf",
  "Pop-up", "Events", "Subscription", "Wholesale",
];

const AUDIENCES = [
  "Young Professionals", "Families", "Foodies", "Tourists",
  "Local Regulars", "Health-Conscious", "Corporate Clients", "Late-Night Crowd",
  "Students", "Wellness", "Vegetarians / Vegans", "Weekend Brunchers",
];

const PRICE_TIERS = [
  { id: "budget", title: "Budget-friendly" },
  { id: "mid",    title: "Mid-tier" },
  { id: "upscale",title: "Upscale" },
  { id: "fine",   title: "Fine dining" },
];

const ATMOSPHERE_TAGS = [
  "Cozy", "Warm", "Bright", "Rustic", "Sleek", "Intimate",
  "Playful", "Family-friendly", "Date-night", "Bold", "Nostalgic", "Wellness",
];

const BRAND_CORES = [
  {
    id: "artisan", title: "The Artisan", tagline: "Craft & Care",
    quote: "Made slowly. On purpose.",
    desc: "For brands rooted in craft — hand-made, small-batch, ingredient-forward. Confident quiet.",
    best: "Bakeries, small-batch CPG, natural wine, single-origin coffee.",
  },
  {
    id: "hearth", title: "The Hearth", tagline: "Warmth & Belonging",
    quote: "The table is always set.",
    desc: "Family-first warmth. The restaurant that feels like home. Generous, unpretentious, welcoming.",
    best: "Neighborhood restaurants, family cafés, comfort-food-forward concepts.",
  },
  {
    id: "nomad", title: "The Nomad", tagline: "Global & Curious",
    quote: "Everywhere and here at once.",
    desc: "Well-traveled and inventive. Global influence pulled together with a clear point of view.",
    best: "Fusion concepts, chef-driven kitchens, tasting menus.",
  },
  {
    id: "purist", title: "The Purist", tagline: "Ingredient-First",
    quote: "Fewer things. Done right.",
    desc: "For the concept where the ingredient is the story. Minimal ornament, uncompromising sourcing.",
    best: "Farm-to-table, sushi omakase, sourdough-first bakeries, cold-pressed CPG.",
  },
  {
    id: "rebel-food", title: "The Rebel", tagline: "Bold & Loud",
    quote: "Turn the volume up.",
    desc: "Loud flavors, loud rooms, and a look to match. Streetwear energy served on a plate.",
    best: "BBQ, taquerias, natural-wine bars, provocative concept restaurants.",
  },
  {
    id: "nostalgic", title: "The Nostalgic", tagline: "Timeless & Familiar",
    quote: "Just like you remembered.",
    desc: "Diners, delis, and old-school confidence. Cozy typography, familiar palettes, no gimmicks.",
    best: "Diners, delis, ice-cream parlors, classic Italian-American, tea rooms.",
  },
];

const BRAND_DIRECTIONS = {
  artisan: [
    { id: "art-workshop", title: "The Workshop", desc: "Craft-focused, tool-forward, honest materials." },
    { id: "art-earth",    title: "Earth Tones",  desc: "Muted, natural, hand-drawn accents." },
    { id: "art-market",   title: "Market Day",   desc: "Chalkboard energy, hand-lettered, humble." },
  ],
  hearth: [
    { id: "hth-hearth",   title: "By the Fire",   desc: "Warm woods, brass, deep reds." },
    { id: "hth-porch",    title: "Front Porch",   desc: "Neighborhood scale, unpretentious." },
    { id: "hth-sunday",   title: "Sunday Table",  desc: "Family-first warmth, generous typography." },
  ],
  nomad: [
    { id: "nom-passport", title: "Passport",      desc: "Global references, editorial confidence." },
    { id: "nom-atlas",    title: "Atlas",         desc: "Considered, curated, well-traveled." },
    { id: "nom-market",   title: "Night Market",  desc: "Punchy color, street energy, loud typography." },
  ],
  purist: [
    { id: "pur-white",    title: "White Room",    desc: "Museum-clean, ingredient-first, minimal." },
    { id: "pur-farm",     title: "The Farm",      desc: "Rustic minimalism, uncoated paper." },
    { id: "pur-lab",      title: "The Lab",       desc: "Clinical precision, single-source discipline." },
  ],
  "rebel-food": [
    { id: "reb-heat",     title: "Heat",          desc: "Bold color, chile-red accents, loud." },
    { id: "reb-poster",   title: "Poster Wall",   desc: "Punk-flyer energy, halftone, movement." },
    { id: "reb-late",     title: "Late Night",    desc: "Neon, nightlife, unapologetic." },
  ],
  nostalgic: [
    { id: "nos-diner",    title: "The Diner",     desc: "Chrome, script logotype, mid-century." },
    { id: "nos-deli",     title: "The Deli",      desc: "Corner-shop energy, hand-painted signs." },
    { id: "nos-tea",      title: "Tea Room",      desc: "Delicate serifs, floral, refined." },
  ],
};

const COLOR_PALETTES = [
  { id: "warm-trattoria", name: "Warm Trattoria", colors: ["#3B1F14", "#C0392B", "#F1E5CB", "#111111"], desc: "Deep umber, tomato red, cream — Italian warmth." },
  { id: "earthy-artisan", name: "Earthy Artisan", colors: ["#3E2F1C", "#A67C52", "#EFE6D4", "#1B1B1B"], desc: "Bread crust, kraft paper, muted olive." },
  { id: "fresh-garden",   name: "Fresh Garden",   colors: ["#0F3B2E", "#7DBE5E", "#F5F0E1", "#111111"], desc: "Herbs, moss, fresh produce, uncoated cream." },
  { id: "modern-mono",    name: "Modern Monochrome", colors: ["#FFFFFF", "#111111", "#F2F2F2", "#D4AF37"], desc: "Ink and paper with a considered gold accent." },
  { id: "coastal",        name: "Coastal",        colors: ["#0E3B4B", "#F4A261", "#F1F5F2", "#2A9D8F"], desc: "Sea + citrus + linen." },
];

const FONT_PAIRS = [
  { id: "editorial-serif", name: "Editorial Serif", headline: "Playfair Display", body: "Inter",         sample: "Trattoria refinement." },
  { id: "warm-humanist",   name: "Warm Humanist",   headline: "Fraunces",         body: "Onest",         sample: "Considered warmth." },
  { id: "market",          name: "Market",          headline: "Bricolage Grotesque", body: "Inter",     sample: "Fresh, direct, cheerful." },
  { id: "classic-diner",   name: "Classic Diner",   headline: "DM Serif Display",  body: "Source Sans 3", sample: "Timeless, familiar." },
  { id: "artisan-slab",    name: "Artisan Slab",    headline: "Bitter",           body: "Lora",         sample: "Craft-first, honest." },
];

const VISUAL_STYLES = [
  { id: "photographic",   title: "Photography-Forward", desc: "Documentary food photography drives the identity." },
  { id: "illustrative",   title: "Illustration-Forward", desc: "Custom illustration carries warmth and story." },
  { id: "typography",     title: "Typography-Led",       desc: "Type + grid alone; no imagery required." },
  { id: "editorial-food", title: "Editorial",            desc: "Magazine-worthy layouts, premium restraint." },
  { id: "playful",        title: "Playful & Punchy",     desc: "Loud color, joyful, high-energy." },
];

const LOGO_DIRECTIONS = [
  { id: "wordmark",  title: "Wordmark",         desc: "Name-only, typographic mark." },
  { id: "emblem",    title: "Emblem / Seal",    desc: "Contained crest with heritage weight." },
  { id: "combo",     title: "Icon + Wordmark",  desc: "Symbol paired with the name." },
  { id: "monogram",  title: "Monogram",         desc: "Initial-based mark, compact and versatile." },
];

export const STEPS = [
  {
    id: "basics", section: "basics",
    heading: (a) => (a?.businessName ? `${a.businessName} Basics` : "Tell Us About the Business"),
    subtitle: () => "The essentials — who you are, what you cook, and where you serve it.",
    fields: [
      { id: "businessName", label: "Business Name", type: "text", placeholder: "e.g., Osteria Nord", required: true },
      { id: "businessType", label: "Business Type", type: "single-tile", options: BUSINESS_TYPES, required: true },
      { id: "cuisine",      label: "Cuisine Focus", type: "single-pill", options: CUISINES, required: true },
      { id: "locations",    label: "Locations",     type: "single-pill", options: LOCATION_COUNTS, required: true },
      {
        id: "diningFormats", label: "How You Serve", hint: "Select all that apply",
        type: "multi-pill", options: DINING_FORMATS.map((d) => ({ id: d, title: d })),
        required: true, min: 1,
      },
      { id: "hqCity", label: "Home City", subLabel: "Optional", type: "text", placeholder: "e.g., Brooklyn, NY" },
    ],
  },
  {
    id: "audience", section: "audience",
    heading: () => "Audience & Vibe",
    subtitle: () => "Who's walking through the door, and what should it feel like when they do?",
    fields: [
      {
        id: "audiences", label: "Target Audience", hint: "Select all that apply",
        type: "multi-tile", compact: true,
        options: AUDIENCES.map((a) => ({ id: a, title: a })),
        required: true, min: 1,
      },
      { id: "priceTier", label: "Price Positioning", type: "single-pill", options: PRICE_TIERS, required: true },
      {
        id: "atmosphere", label: "Atmosphere Tags", hint: "Select all that apply",
        type: "multi-pill", options: ATMOSPHERE_TAGS.map((a) => ({ id: a, title: a })),
        required: true, min: 1,
      },
    ],
  },
  {
    id: "brand-core", section: "brand-core",
    heading: () => "Choose Your Brand Personality",
    subtitle: () => "The archetype that best expresses the concept and the plate.",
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
  { id: "palette", section: "palette", heading: () => "Color Palette", subtitle: () => "Colors that will carry the concept from menu to storefront.",
    fields: [{ id: "palette", label: null, type: "palette-select", options: COLOR_PALETTES, required: true }] },
  { id: "fonts", section: "fonts", heading: () => "Typography", subtitle: () => "Pick a pairing that matches how the food feels.",
    fields: [{ id: "fontPair", label: null, type: "font-select", options: FONT_PAIRS, required: true }] },
  {
    id: "visual", section: "visual",
    heading: () => "Visual Identity",
    subtitle: () => "The primary direction for imagery and marketing surfaces.",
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
    ["Business Name", "businessName"],
    ["Business Type", "businessType"],
    ["Cuisine", "cuisine"],
    ["Locations", "locations"],
    ["Dining Formats", "diningFormats"],
    ["Home City", "hqCity"],
  ]},
  { section: "Audience & Vibe", entries: [
    ["Audience", "audiences"],
    ["Price Tier", "priceTier"],
    ["Atmosphere", "atmosphere"],
  ]},
  { section: "Brand Personality", entries: [["Archetype", "brandCore"]] },
  { section: "Brand Direction",   entries: [["Sub-Direction", "brandDirection"]] },
  { section: "Palette", entries: [["Palette", "palette"]] },
  { section: "Fonts",   entries: [["Font Pair", "fontPair"]] },
  { section: "Visual Identity", entries: [["Style", "visualStyle"], ["Notes", "visualNotes"]] },
  { section: "Logo", entries: [["Direction", "logoDirection"], ["Upload", "logoUpload"], ["Notes", "logoNotes"]] },
];

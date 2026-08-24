// Generic onboarding flow — for businesses or brands that don't fit
// the other categories. Deliberately flexible.

export const SECTIONS = [
  { id: "basics",    title: "Business Basics",   short: "Basics" },
  { id: "offering",  title: "Offering & Audience", short: "Offering" },
  { id: "brand-core",title: "Brand Personality",  short: "Core" },
  { id: "brand-dir", title: "Brand Direction",    short: "Direction" },
  { id: "palette",   title: "Color Palette",      short: "Colors" },
  { id: "fonts",     title: "Typography",         short: "Fonts" },
  { id: "visual",    title: "Visual Identity",    short: "Visual" },
  { id: "logo",      title: "Logo",               short: "Logo" },
  { id: "review",    title: "Review",             short: "Review" },
];

const INDUSTRIES = [
  { id: "professional-services", title: "Professional Services" },
  { id: "healthcare",  title: "Healthcare" },
  { id: "education",   title: "Education" },
  { id: "real-estate", title: "Real Estate" },
  { id: "wellness",    title: "Wellness / Fitness" },
  { id: "creative",    title: "Creative Studio" },
  { id: "manufacturing", title: "Manufacturing" },
  { id: "hospitality", title: "Hospitality / Travel" },
  { id: "media",       title: "Media / Publishing" },
  { id: "nonprofit",   title: "Nonprofit" },
  { id: "agency",      title: "Agency" },
  { id: "other",       title: "Other" },
];

const BUSINESS_MODELS = [
  { id: "product",     title: "Product",       desc: "You make and sell a thing" },
  { id: "service",     title: "Service",       desc: "You do work for clients or customers" },
  { id: "marketplace", title: "Marketplace",   desc: "Two- or multi-sided platform" },
  { id: "nonprofit",   title: "Nonprofit",     desc: "Mission-first, non-commercial" },
  { id: "agency",      title: "Agency / Studio", desc: "Creative or professional agency" },
  { id: "other",       title: "Other",         desc: "Something not listed here" },
];

const STAGES = [
  { id: "idea",       title: "Idea" },
  { id: "early",      title: "Early" },
  { id: "growing",    title: "Growing" },
  { id: "established",title: "Established" },
  { id: "rebrand",    title: "Rebranding" },
];

const REGIONS = [
  { id: "local",       title: "Local" },
  { id: "regional",    title: "Regional" },
  { id: "national",    title: "National" },
  { id: "international", title: "International" },
  { id: "online-only", title: "Online-Only" },
];

const AUDIENCE_TAGS = [
  "Consumers", "Small Businesses", "Enterprises", "Nonprofits",
  "Institutions", "Government", "Creators", "Families",
  "Students", "Professionals", "Communities", "Members",
];

const BRAND_CORES = [
  {
    id: "expert", title: "The Expert", tagline: "Trust & Authority",
    quote: "Depth, delivered.",
    desc: "Considered, credentialed, unmistakably competent. The brand you'd hire without a second thought.",
    best: "Professional services, healthcare, finance, education.",
  },
  {
    id: "caretaker", title: "The Caretaker", tagline: "Warmth & Service",
    quote: "We're here for you.",
    desc: "Human-first, generous, and reassuring. The brand that leads with care instead of credentials.",
    best: "Wellness, nonprofits, community-focused services, family businesses.",
  },
  {
    id: "maker", title: "The Maker", tagline: "Craft & Materiality",
    quote: "Made by hand, on purpose.",
    desc: "Craft-forward, honest materials, disciplined restraint. Confident quiet.",
    best: "Studios, artisans, small manufacturers, design-forward services.",
  },
  {
    id: "connector", title: "The Connector", tagline: "Community & Belonging",
    quote: "Better together.",
    desc: "For brands that live and die on relationships. Warm, invitational, community-first.",
    best: "Membership orgs, hospitality, coworking, community platforms.",
  },
  {
    id: "visionary", title: "The Visionary", tagline: "Ambition & Future",
    quote: "Look up, and further.",
    desc: "Bold, category-forward, unafraid to name the future. Editorial confidence, ambitious voice.",
    best: "Ventures, agencies, mission-driven brands, thought leaders.",
  },
  {
    id: "steady", title: "The Steady", tagline: "Reliability & Calm",
    quote: "Every time. On time.",
    desc: "Dependable, unshowy, and quietly excellent. The brand that never lets you down.",
    best: "Logistics, infrastructure, services, family-run companies.",
  },
];

const BRAND_DIRECTIONS = {
  expert: [
    { id: "exp-atrium", title: "Atrium",         desc: "Institutional calm, considered restraint." },
    { id: "exp-brief",  title: "The Brief",      desc: "Editorial clarity, precise, publication-worthy." },
    { id: "exp-index",  title: "The Index",      desc: "Data-forward, rigorously typeset." },
  ],
  caretaker: [
    { id: "car-hearth", title: "Hearth",         desc: "Warm woods, generous type, human." },
    { id: "car-porch",  title: "Porch",          desc: "Neighborhood scale, plainspoken." },
    { id: "car-bloom",  title: "Bloom",          desc: "Soft palette, hand-drawn accents." },
  ],
  maker: [
    { id: "mak-workshop", title: "The Workshop",  desc: "Craft-focused, tool-forward, honest." },
    { id: "mak-uncoated", title: "Uncoated",     desc: "Rough paper, understated marks, humility." },
    { id: "mak-heritage", title: "Heritage",     desc: "Warm palette, considered serifs, history." },
  ],
  connector: [
    { id: "con-square", title: "Town Square",     desc: "Civic, welcoming, gathered." },
    { id: "con-round",  title: "Round Table",     desc: "Rounded forms, generous colors, human." },
    { id: "con-porch",  title: "Front Porch",     desc: "Everyday warmth, community-first." },
  ],
  visionary: [
    { id: "vis-signal", title: "New Signal",      desc: "High-contrast, category-forward, unmistakable." },
    { id: "vis-orbit",  title: "Orbit",           desc: "Future-forward, kinetic, ambitious." },
    { id: "vis-manifest",title: "Manifesto",      desc: "Editorial voice, statement typography." },
  ],
  steady: [
    { id: "std-anchor", title: "Anchor",          desc: "Grounded, reliable, unshowy." },
    { id: "std-atlas",  title: "Atlas",           desc: "Systemic, gridded, disciplined." },
    { id: "std-line",   title: "The Line",        desc: "Clean lines, calm palette, quiet confidence." },
  ],
};

const COLOR_PALETTES = [
  { id: "professional-navy", name: "Professional Navy", colors: ["#0F2A46", "#3B7EA1", "#EDF1F5", "#111111"], desc: "Trustworthy blues, precise and clear." },
  { id: "editorial-neutral", name: "Editorial Neutral", colors: ["#111111", "#F2EFE9", "#8A7B6B", "#B0233B"], desc: "Ink, cream, taupe, with a signal accent." },
  { id: "warm-earth",        name: "Warm Earth",        colors: ["#2E2A22", "#B26E3C", "#F1E9DA", "#111111"], desc: "Grounded, heritage-forward, honest." },
  { id: "modern-mono",       name: "Modern Monochrome", colors: ["#FFFFFF", "#111111", "#F2F2F2", "#0066FF"], desc: "Ink and paper with a single accent." },
  { id: "botanical",         name: "Botanical",         colors: ["#0F3B2E", "#7DBE5E", "#F5F0E1", "#111111"], desc: "Deep green, garden, uncoated cream." },
];

const FONT_PAIRS = [
  { id: "modern-sans",     name: "Modern Sans",     headline: "Space Grotesk",       body: "Onest",         sample: "Contemporary, restrained." },
  { id: "editorial-serif", name: "Editorial Serif", headline: "Fraunces",            body: "Inter",         sample: "Trustworthy editorial." },
  { id: "warm-humanist",   name: "Warm Humanist",   headline: "Instrument Serif",    body: "Lora",          sample: "Considered, warm, human." },
  { id: "clean-grotesque", name: "Clean Grotesque", headline: "Bricolage Grotesque", body: "Inter",         sample: "Kinetic and modern." },
  { id: "classic-slab",    name: "Classic Slab",    headline: "Bitter",              body: "Source Sans 3", sample: "Plainspoken and institutional." },
];

const VISUAL_STYLES = [
  { id: "minimal-editorial", title: "Minimal Editorial", desc: "Typography and grid alone; no imagery required." },
  { id: "photo-forward",     title: "Photography-Forward", desc: "Documentary photography drives the identity." },
  { id: "illustration",      title: "Illustration-Forward", desc: "Custom illustration carries the tone." },
  { id: "iconographic",      title: "Iconographic",       desc: "Rich icon system does the heavy lifting." },
  { id: "pattern",           title: "Pattern & Motif",    desc: "Repeating motifs signal the brand." },
];

const LOGO_DIRECTIONS = [
  { id: "wordmark",  title: "Wordmark",         desc: "Name-only, typographic mark." },
  { id: "combo",     title: "Icon + Wordmark",  desc: "Symbol paired with the name." },
  { id: "monogram",  title: "Monogram",         desc: "Initial-based mark, compact." },
  { id: "emblem",    title: "Emblem / Seal",    desc: "Contained crest, ceremonial in weight." },
];

export const STEPS = [
  {
    id: "basics", section: "basics",
    heading: (a) => (a?.businessName ? `${a.businessName} Basics` : "Tell Us About the Business"),
    subtitle: () => "The essentials — who you are, what you do, and how far you reach.",
    fields: [
      { id: "businessName", label: "Business Name", type: "text", placeholder: "e.g., Northlake Studio", required: true },
      { id: "industry",     label: "Industry",      type: "single-pill", options: INDUSTRIES, required: true },
      { id: "businessType", label: "Business Model", type: "single-tile", options: BUSINESS_MODELS, required: true },
      { id: "stage",        label: "Stage",         type: "single-pill", options: STAGES, required: true },
      { id: "reach",        label: "Reach",         type: "single-pill", options: REGIONS, required: true },
      { id: "hqCity",       label: "Home City",     subLabel: "Optional", type: "text", placeholder: "e.g., Portland, OR" },
    ],
  },
  {
    id: "offering", section: "offering",
    heading: () => "Offering & Audience",
    subtitle: () => "What you offer, who you serve, and why they choose you.",
    fields: [
      {
        id: "offering", label: "What You Offer", type: "textarea",
        placeholder: "In a sentence or two — describe the core offering.",
        required: true,
      },
      {
        id: "audiences", label: "Primary Audience", hint: "Select all that apply",
        type: "multi-tile", compact: true,
        options: AUDIENCE_TAGS.map((a) => ({ id: a, title: a })),
        required: true, min: 1,
      },
      {
        id: "valueProp", label: "Unique Value", subLabel: "Optional", type: "textarea",
        placeholder: "What makes you different from the alternatives?",
      },
    ],
  },
  {
    id: "brand-core", section: "brand-core",
    heading: () => "Choose Your Brand Personality",
    subtitle: () => "Pick the archetype that best expresses the brand.",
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
  { id: "palette", section: "palette", heading: () => "Color Palette", subtitle: () => "Colors that will carry the brand across every surface.",
    fields: [{ id: "palette", label: null, type: "palette-select", options: COLOR_PALETTES, required: true }] },
  { id: "fonts", section: "fonts", heading: () => "Typography", subtitle: () => "Pick a pairing that fits the brand's tone.",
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
    ["Industry", "industry"],
    ["Business Model", "businessType"],
    ["Stage", "stage"],
    ["Reach", "reach"],
    ["Home City", "hqCity"],
  ]},
  { section: "Offering & Audience", entries: [
    ["Offering", "offering"],
    ["Audience", "audiences"],
    ["Unique Value", "valueProp"],
  ]},
  { section: "Brand Personality", entries: [["Archetype", "brandCore"]] },
  { section: "Brand Direction",   entries: [["Sub-Direction", "brandDirection"]] },
  { section: "Palette", entries: [["Palette", "palette"]] },
  { section: "Fonts",   entries: [["Font Pair", "fontPair"]] },
  { section: "Visual Identity", entries: [["Style", "visualStyle"], ["Notes", "visualNotes"]] },
  { section: "Logo", entries: [["Direction", "logoDirection"], ["Upload", "logoUpload"], ["Notes", "logoNotes"]] },
];

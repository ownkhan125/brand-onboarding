// Tech / product onboarding flow — mirrors the shared shape from ./steps.js
// Field types are shared with the political flow (see steps.js docstring).

export const SECTIONS = [
  { id: "basics",    title: "Company Basics",    short: "Basics" },
  { id: "product",   title: "Product & Users",   short: "Product" },
  { id: "brand-core",title: "Brand Personality", short: "Core" },
  { id: "brand-dir", title: "Brand Direction",   short: "Direction" },
  { id: "palette",   title: "Color Palette",     short: "Colors" },
  { id: "fonts",     title: "Typography",        short: "Fonts" },
  { id: "visual",    title: "Visual Identity",   short: "Visual" },
  { id: "logo",      title: "Logo",              short: "Logo" },
  { id: "review",    title: "Review",            short: "Review" },
];

const COMPANY_TYPES = [
  { id: "saas",         title: "SaaS",            desc: "A subscription software business" },
  { id: "consumer-app", title: "Consumer App",    desc: "A mobile-first product for individuals" },
  { id: "marketplace",  title: "Marketplace",     desc: "Two- or multi-sided platform" },
  { id: "dev-tool",     title: "Developer Tool",  desc: "APIs, SDKs, or infrastructure for engineers" },
  { id: "ai",           title: "AI Product",      desc: "Model-, agent-, or ML-powered offering" },
  { id: "hardware",     title: "Hardware / IoT",  desc: "Physical device paired with software" },
  { id: "fintech",      title: "Fintech",         desc: "Financial or payments product" },
  { id: "other",        title: "Other",           desc: "Something not listed here" },
];

const STAGES = [
  { id: "idea",       title: "Idea" },
  { id: "pre-seed",   title: "Pre-Seed" },
  { id: "seed",       title: "Seed" },
  { id: "series-a+",  title: "Series A+" },
  { id: "profitable", title: "Established" },
];

const HQ_REGIONS = [
  { id: "us-west",  title: "US West" },
  { id: "us-east",  title: "US East" },
  { id: "eu",       title: "Europe" },
  { id: "uk",       title: "UK" },
  { id: "apac",     title: "APAC" },
  { id: "latam",    title: "LATAM" },
  { id: "remote",   title: "Fully Remote" },
];

const AUDIENCES = [
  "Developers", "Product Teams", "Small Businesses", "Enterprises",
  "Consumers", "Students", "Creators", "Data Teams",
  "Security Teams", "Marketers", "Designers", "Operators",
];

const FEATURE_TAGS = [
  "AI / ML", "Automation", "Analytics", "Collaboration",
  "Integrations", "Workflow", "Real-time", "Self-serve",
  "Enterprise SSO", "Mobile-first", "Offline-capable", "Open Source",
];

const BRAND_CORES = [
  {
    id: "innovator", title: "The Innovator", tagline: "Bold & Forward",
    quote: "What if we just built it?",
    desc: "Products that feel like a leap. Visual language that treats convention as a starting line, not a limit.",
    best: "Category-defining products, greenfield markets, ambitious founders.",
  },
  {
    id: "builder", title: "The Builder", tagline: "Craft & Reliability",
    quote: "The details are the product.",
    desc: "Considered, quiet confidence. Dev tools, infra, and craft-forward products that earn trust through rigor.",
    best: "Developer tools, infrastructure, engineering-led teams.",
  },
  {
    id: "rebel", title: "The Rebel", tagline: "Disruption & Edge",
    quote: "The old way was always going to break.",
    desc: "For products picking a fight with a bloated incumbent. High-contrast, unmistakable, movement-forward.",
    best: "Challenger brands, DevEx rebellions, category-shifting AI.",
  },
  {
    id: "guide", title: "The Guide", tagline: "Clarity & Trust",
    quote: "You're already better than you think.",
    desc: "The calm expert. Reassuring, human, and always one step ahead of the user without showing off.",
    best: "Fintech, healthtech, education, anything that demands trust.",
  },
  {
    id: "explorer", title: "The Explorer", tagline: "Curiosity & Play",
    quote: "Let's see what's out there.",
    desc: "Playful, generous, and open-ended. Great for products that reward experimentation.",
    best: "Creator tools, consumer apps, generative AI, community platforms.",
  },
  {
    id: "sage", title: "The Sage", tagline: "Depth & Intelligence",
    quote: "Truth, well-arranged, wins.",
    desc: "Editorial, data-forward, and quietly authoritative. For products that turn complexity into clarity.",
    best: "Analytics, data platforms, research-heavy verticals.",
  },
];

const BRAND_DIRECTIONS = {
  innovator: [
    { id: "inv-orbit",  title: "Orbit",          desc: "Kinetic gradients, future-forward, motion-native." },
    { id: "inv-lab",    title: "The Lab",        desc: "Scientific precision with a playful edge." },
    { id: "inv-signal", title: "New Signal",     desc: "High-contrast, movement-forward, unmistakable." },
  ],
  builder: [
    { id: "bld-atlas",  title: "Atlas",          desc: "Systemic, gridded, deeply considered." },
    { id: "bld-console",title: "Console",        desc: "Monospace-forward, terminal DNA, engineer-first." },
    { id: "bld-forge",  title: "The Forge",      desc: "Industrial confidence, weighty typography, calm." },
  ],
  rebel: [
    { id: "reb-riot",   title: "Riot",           desc: "Loud, disruptive, poster-native." },
    { id: "reb-grit",   title: "Grit",           desc: "Raw texture, honest edges, unpolished on purpose." },
    { id: "reb-neon",   title: "Neon Underground",desc: "Nightlife colors, subculture cues, provocation." },
  ],
  guide: [
    { id: "gde-hearth", title: "Hearth",         desc: "Warm, human, quietly premium." },
    { id: "gde-brief",  title: "The Brief",      desc: "Editorial trust, spreadsheet confidence." },
    { id: "gde-atrium", title: "Atrium",         desc: "Institutional calm, considered restraint." },
  ],
  explorer: [
    { id: "exp-field",  title: "Open Field",     desc: "Airy, generous, playful without childishness." },
    { id: "exp-canvas", title: "Canvas",         desc: "Illustration-forward, hand-crafted warmth." },
    { id: "exp-mixtape",title: "Mixtape",        desc: "Eclectic, referential, community-first." },
  ],
  sage: [
    { id: "sag-index",  title: "The Index",      desc: "Data-forward, editorial, rigorously typeset." },
    { id: "sag-observatory",title: "Observatory",desc: "Deep space palettes, scientific serifs." },
    { id: "sag-library",title: "The Library",    desc: "Considered serifs, long-form-first, quiet." },
  ],
};

const COLOR_PALETTES = [
  { id: "deep-indigo", name: "Deep Indigo",   colors: ["#0B1020", "#3D5AFE", "#EEF0FF", "#111827"], desc: "Cool, precise, quietly premium." },
  { id: "neon-cyber",  name: "Neon Cyber",    colors: ["#050A18", "#00E1FF", "#FF3EA5", "#0FFF95"], desc: "High-contrast, cyberpunk energy." },
  { id: "warm-terminal", name: "Warm Terminal", colors: ["#1B1B1B", "#FF7A29", "#F4EFE6", "#111111"], desc: "Terminal warmth, dev-first, honest." },
  { id: "clean-minimal", name: "Clean Minimal", colors: ["#FFFFFF", "#000000", "#F4F4F4", "#0066FF"], desc: "Editorial calm, single accent." },
  { id: "cosmic",      name: "Cosmic",        colors: ["#0C0F1A", "#7B61FF", "#FDE68A", "#22D3EE"], desc: "Space-forward, generative, hopeful." },
];

const FONT_PAIRS = [
  { id: "geometric-mono", name: "Geometric + Mono", headline: "Space Grotesk", body: "JetBrains Mono", sample: "Engineered clarity." },
  { id: "modern-grotesque", name: "Modern Grotesque", headline: "Onest", body: "Onest", sample: "Contemporary, restrained." },
  { id: "editorial-serif", name: "Editorial Serif", headline: "Fraunces", body: "Inter", sample: "Editorial confidence." },
  { id: "techno-display",  name: "Techno Display",  headline: "Bricolage Grotesque", body: "Inter", sample: "Kinetic, modern, category-first." },
  { id: "warm-humanist",   name: "Warm Humanist",   headline: "Instrument Serif", body: "Inter", sample: "Trustworthy, human, calm." },
];

const VISUAL_STYLES = [
  { id: "minimal-saas",   title: "Minimal SaaS",   desc: "Clean grids, product-first, no ornament." },
  { id: "product-forward",title: "Product-Forward", desc: "UI screenshots, embedded product moments." },
  { id: "data-rich",      title: "Data-Rich",       desc: "Charts, diagrams, and data as illustration." },
  { id: "illustrative",   title: "Illustrative",    desc: "Custom illustration carries the tone." },
  { id: "editorial",      title: "Editorial",       desc: "Typography-led with premium restraint." },
];

const LOGO_DIRECTIONS = [
  { id: "wordmark",     title: "Wordmark",         desc: "Name-only, typographic mark." },
  { id: "combo",        title: "Symbol + Wordmark",desc: "Icon paired with the company name." },
  { id: "monogram",     title: "Monogram",         desc: "Initial-based mark, compact and versatile." },
  { id: "icon",         title: "Icon-only",        desc: "Symbol strong enough to stand alone." },
];

export const STEPS = [
  // 1
  {
    id: "basics",
    section: "basics",
    heading: (a) => (a?.companyName ? `${a.companyName} Basics` : "Let's Start With the Product"),
    subtitle: () => "The essentials: who you are, what you're building, and where you are on the journey.",
    fields: [
      { id: "companyName", label: "Company Name", type: "text", placeholder: "Acme Systems", required: true },
      { id: "productName", label: "Product Name", subLabel: "Optional", type: "text", placeholder: "e.g., Acme Cloud" },
      { id: "companyType", label: "Company Type", type: "single-tile", options: COMPANY_TYPES, required: true },
      { id: "stage",       label: "Stage", type: "single-pill", options: STAGES, required: true },
      { id: "foundingYear",label: "Founded", subLabel: "Optional", type: "text", placeholder: "e.g., 2023" },
      { id: "hqRegion",    label: "HQ Region", type: "single-pill", options: HQ_REGIONS, required: true },
    ],
  },
  // 2
  {
    id: "product",
    section: "product",
    heading: () => "Product & Users",
    subtitle: () => "Who's it for, and what problem does it actually solve?",
    fields: [
      {
        id: "audiences", label: "Primary Audiences", hint: "Select all that apply",
        type: "multi-tile", compact: true,
        options: AUDIENCES.map((a) => ({ id: a, title: a })),
        required: true, min: 1,
      },
      {
        id: "coreProblem", label: "Core Problem You Solve", type: "textarea",
        placeholder: "In one or two sentences — what's the pain, and why does it matter?",
        required: true,
      },
      {
        id: "features", label: "Key Feature Themes", hint: "Select all that apply",
        type: "multi-pill",
        options: FEATURE_TAGS.map((f) => ({ id: f, title: f })),
        required: true, min: 1,
      },
    ],
  },
  // 3
  {
    id: "brand-core",
    section: "brand-core",
    heading: () => "Choose Your Brand Personality",
    subtitle: () => "Pick the archetype that best fits the product and the team behind it.",
    fields: [
      { id: "brandCore", label: null, type: "single-tile", variant: "rich", options: BRAND_CORES, required: true },
    ],
  },
  // 4
  {
    id: "brand-dir",
    section: "brand-dir",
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
  // 5
  { id: "palette", section: "palette", heading: () => "Color Palette", subtitle: () => "Colors that will carry the product across every surface.",
    fields: [{ id: "palette", label: null, type: "palette-select", options: COLOR_PALETTES, required: true }] },
  // 6
  { id: "fonts", section: "fonts", heading: () => "Typography", subtitle: () => "Pick a pairing that fits the product's tone.",
    fields: [{ id: "fontPair", label: null, type: "font-select", options: FONT_PAIRS, required: true }] },
  // 7
  {
    id: "visual", section: "visual",
    heading: () => "Visual Identity",
    subtitle: () => "The primary direction for imagery and marketing surfaces.",
    fields: [
      { id: "visualStyle", label: null, type: "single-tile", options: VISUAL_STYLES, required: true },
      { id: "visualNotes", label: "Notes", subLabel: "Optional", type: "textarea", placeholder: "References, must-haves, or things to avoid…" },
    ],
  },
  // 8
  {
    id: "logo", section: "logo",
    heading: () => "Logo",
    subtitle: () => "Pick a direction — we'll take it from there.",
    fields: [
      { id: "logoDirection", label: "Direction", type: "single-tile", options: LOGO_DIRECTIONS, required: true },
      { id: "logoUpload",    label: "Existing logo", subLabel: "Optional", type: "logo-upload" },
      { id: "logoNotes",     label: "Notes", subLabel: "Optional", type: "textarea", placeholder: "Constraints, references, or history for the mark…" },
    ],
  },
  // 9
  {
    id: "review", section: "review",
    heading: () => "Review",
    subtitle: () => "Confirm your answers before submitting.",
    fields: [{ id: "__review", type: "review" }],
  },
];

export const SUMMARY = [
  { section: "Basics", entries: [
    ["Company Name", "companyName"],
    ["Product Name", "productName"],
    ["Company Type", "companyType"],
    ["Stage", "stage"],
    ["Founded", "foundingYear"],
    ["HQ Region", "hqRegion"],
  ]},
  { section: "Product & Users", entries: [
    ["Audiences", "audiences"],
    ["Core Problem", "coreProblem"],
    ["Feature Themes", "features"],
  ]},
  { section: "Brand Personality", entries: [["Archetype", "brandCore"]] },
  { section: "Brand Direction",   entries: [["Sub-Direction", "brandDirection"]] },
  { section: "Palette", entries: [["Palette", "palette"]] },
  { section: "Fonts",   entries: [["Font Pair", "fontPair"]] },
  { section: "Visual Identity", entries: [["Style", "visualStyle"], ["Notes", "visualNotes"]] },
  { section: "Logo", entries: [["Direction", "logoDirection"], ["Upload", "logoUpload"], ["Notes", "logoNotes"]] },
];

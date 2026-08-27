// Nanolix Digital — Brand Onboarding flow.
//
// The flow is driven by the SECTIONS list (order + titles) and the STEPS list
// (fields + validation). The 6 business categories and their sub-categories
// below are the source of truth — the OnboardingClient renders sub-category
// options dynamically based on the selected category.
//
// Field types used by the client:
//   - "single-tile"   — one large card per option (radio, icon + title + desc)
//   - "single-pill"   — compact pill row (radio)
//   - "multi-tile"    — multi-select tile grid
//   - "multi-pill"    — multi-select pill row
//   - "text"          — single-line text
//   - "textarea"      — multi-line text
//   - "palette-select" — preset colour palette picker
//   - "font-select"   — preset font-pair picker
//   - "logo-upload"   — file input
//   - "review"        — final review step

export const SECTIONS = [
  { id: "basics",       title: "Client Basics",       short: "Basics" },
  { id: "category",     title: "Business Category",   short: "Category" },
  { id: "subcategory",  title: "Sub-Category",        short: "Sub" },
  { id: "about",        title: "About the Business",  short: "About" },
  { id: "audience",     title: "Audience & Goals",    short: "Audience" },
  { id: "services",     title: "Services Required",   short: "Services" },
  { id: "personality",  title: "Brand Personality",   short: "Personality" },
  { id: "palette",      title: "Colour Palette",      short: "Colours" },
  { id: "fonts",        title: "Typography",          short: "Fonts" },
  { id: "visual",       title: "Visual Style",        short: "Visual" },
  { id: "logo",         title: "Logo & Assets",       short: "Logo" },
  { id: "review",       title: "Review",              short: "Review" },
];

// -----------------------------------------------------------------------
// Categories & sub-categories — source of truth (do not modify without
// updating the spec).
// -----------------------------------------------------------------------
export const CATEGORIES = [
  {
    id: "ecommerce",
    title: "E-Commerce",
    desc: "Online store selling physical or digital products.",
  },
  {
    id: "saas",
    title: "SaaS / App",
    desc: "Software product, platform, or mobile app.",
  },
  {
    id: "services",
    title: "Services / Agency",
    desc: "Consultancy, agency, clinic, contractor, or B2B services.",
  },
  {
    id: "hospitality",
    title: "Restaurant / Hospitality",
    desc: "Restaurant, café, hotel, salon, or venue.",
  },
  {
    id: "personal",
    title: "Personal Brand",
    desc: "Creator, coach, consultant, or portfolio.",
  },
  {
    id: "nonprofit",
    title: "Nonprofit / Community",
    desc: "Charity, foundation, association, or community org.",
  },
];

export const SUB_CATEGORIES = {
  ecommerce: [
    "Fashion & Apparel",
    "Beauty & Skincare",
    "Jewellery & Accessories",
    "Home & Furniture",
    "Electronics & Gadgets",
    "Food & Beverage",
    "Health & Supplements",
    "Sports & Fitness",
    "Baby & Kids",
    "Pet Supplies",
    "Books & Stationery",
    "Automotive Parts",
    "Digital Products",
    "Handmade / Artisan",
    "Other",
  ],
  saas: [
    "CRM & Sales",
    "Marketing & Automation",
    "Analytics & BI",
    "Fintech & Payments",
    "HR & Recruiting",
    "Project Management",
    "Healthcare / MedTech",
    "EdTech",
    "Real Estate Tech",
    "Logistics & Supply Chain",
    "AI & Data Tools",
    "Developer Tools",
    "Cybersecurity",
    "Mobile App",
    "Other",
  ],
  services: [
    "Marketing / Advertising Agency",
    "Design / Creative Studio",
    "Software Development",
    "IT Services & Support",
    "Legal Services",
    "Accounting & Tax",
    "Consulting / Strategy",
    "Real Estate",
    "Construction & Contracting",
    "Interior Design",
    "Healthcare & Clinics",
    "Dental",
    "Fitness & Coaching",
    "Education & Training",
    "Travel & Tourism",
    "Logistics & Freight",
    "Event Management",
    "Cleaning Services",
    "Automotive Services",
    "Other",
  ],
  hospitality: [
    "Restaurant",
    "Cafe & Coffee Shop",
    "Bakery & Desserts",
    "Fast Food / QSR",
    "Fine Dining",
    "Cloud Kitchen",
    "Bar & Lounge",
    "Hotel & Resort",
    "Guest House / BnB",
    "Salon & Spa",
    "Barbershop",
    "Gym & Studio",
    "Event Venue",
    "Catering",
    "Other",
  ],
  personal: [
    "Coach / Mentor",
    "Consultant",
    "Photographer",
    "Videographer",
    "Designer",
    "Developer",
    "Writer / Author",
    "Artist / Illustrator",
    "Musician",
    "Content Creator / Influencer",
    "Speaker",
    "Fitness Trainer",
    "Therapist / Counsellor",
    "Real Estate Agent",
    "Other",
  ],
  nonprofit: [
    "Education & Literacy",
    "Health & Medical Aid",
    "Poverty & Hunger Relief",
    "Orphan & Child Welfare",
    "Water & Sanitation",
    "Environment & Climate",
    "Animal Welfare",
    "Women Empowerment",
    "Disability Support",
    "Disaster Relief",
    "Religious / Faith-based",
    "Arts & Culture",
    "Community Development",
    "Advocacy & Human Rights",
    "Other",
  ],
};

// -----------------------------------------------------------------------
// Option catalogues — services, personality, palettes, fonts, visual, logo
// -----------------------------------------------------------------------
export const SERVICES_OFFERED = [
  { id: "logo",       title: "Logo Design",             desc: "Primary mark, wordmark, or monogram." },
  { id: "identity",   title: "Full Brand Identity",     desc: "Logo system, palette, typography, guidelines." },
  { id: "guidelines", title: "Brand Guidelines",        desc: "Usage rules, tone of voice, do's & don'ts." },
  { id: "website",    title: "Website Design",          desc: "Marketing site or landing pages." },
  { id: "webdev",     title: "Website Development",     desc: "Build-out on Next.js, WordPress, Shopify, etc." },
  { id: "uiux",       title: "UI/UX Design",            desc: "Product interfaces — web app or SaaS." },
  { id: "mobile",     title: "Mobile App Design",       desc: "iOS / Android app UI." },
  { id: "ecom",       title: "E-Commerce Store",        desc: "Shopify, WooCommerce, or headless build." },
  { id: "social",     title: "Social Media Kit",        desc: "Templates for posts, stories, thumbnails." },
  { id: "packaging",  title: "Packaging Design",        desc: "Product packaging and print collateral." },
  { id: "rebrand",    title: "Rebrand / Refresh",       desc: "Modernise or reposition an existing brand." },
  { id: "other",      title: "Other",                   desc: "Something not listed — tell us in the notes." },
];

export const BRAND_GOALS = [
  "Launch a new brand",
  "Rebrand / refresh existing",
  "Enter a new market",
  "Raise perceived quality",
  "Attract a new audience",
  "Improve conversion",
  "Stand out from competitors",
  "Prepare for investors",
  "Support a product launch",
  "Other",
];

export const PERSONALITY_TRAITS = [
  "Modern",       "Classic",       "Bold",         "Minimal",
  "Playful",      "Serious",       "Luxurious",    "Approachable",
  "Trustworthy",  "Innovative",    "Elegant",      "Energetic",
  "Warm",         "Sophisticated", "Youthful",     "Premium",
];

export const BRAND_VOICE = [
  { id: "professional",  title: "Professional",  desc: "Polished, precise, industry-credible." },
  { id: "friendly",      title: "Friendly",      desc: "Warm, approachable, conversational." },
  { id: "bold",          title: "Bold",          desc: "Direct, opinionated, confident." },
  { id: "playful",       title: "Playful",       desc: "Witty, human, lighthearted." },
  { id: "authoritative", title: "Authoritative", desc: "Expert-led, considered, definitive." },
  { id: "inspirational", title: "Inspirational", desc: "Uplifting, aspirational, motivating." },
];

// Preset colour palettes
export const COLOR_PALETTES = [
  { id: "midnight-signal",  name: "Midnight Signal",  colors: ["#0B0E14", "#3E7CB1", "#C9CFDA", "#FF9F1C"], desc: "Editorial dark with a signal accent — modern SaaS energy." },
  { id: "mono-contrast",    name: "Monochrome",       colors: ["#000000", "#FFFFFF", "#B3B3B3", "#FF3B30"], desc: "High-contrast neutrals with a single loud accent." },
  { id: "warm-earth",       name: "Warm Earth",       colors: ["#2E2A22", "#B26E3C", "#F1E9DA", "#111111"], desc: "Grounded, hospitality-friendly, hand-crafted." },
  { id: "fresh-mint",       name: "Fresh Mint",       colors: ["#0F3D2E", "#37B47E", "#EAF7EF", "#111111"], desc: "Wellness, growth, sustainable products." },
  { id: "sunset-coral",     name: "Sunset Coral",     colors: ["#2A1A2C", "#F26A5A", "#FFD3B5", "#241E2E"], desc: "Warm, human, retail-friendly." },
  { id: "royal-navy",       name: "Royal Navy",       colors: ["#0B1F3A", "#C9A227", "#EFEAE0", "#111111"], desc: "Trust, legacy, premium services." },
  { id: "share-own",        name: "I'll share my own", colors: ["#333333", "#555555", "#888888", "#BBBBBB"], desc: "You already have colours — we'll match them." },
  { id: "custom",           name: "Custom",            colors: ["#FF6A1F", "#FFB37A", "#FFE1CC", "#111111"], desc: "Design a fresh palette — tell us what you're picturing." },
  { id: "other",            name: "Other",             colors: ["#4B4B4B", "#7F7F7F", "#B3B3B3", "#E6E6E6"], desc: "Something else in mind — describe it below." },
];

// Font pairs
export const FONT_PAIRS = [
  { id: "modern-sans",       name: "Modern Sans",       headline: "Space Grotesk",       body: "Onest",         sample: "Clean, contemporary, precise." },
  { id: "classic-editorial", name: "Classic Editorial", headline: "Playfair Display",    body: "Inter",         sample: "Serif with authority." },
  { id: "heritage",          name: "Heritage",          headline: "Cormorant Garamond",  body: "Lora",          sample: "Considered, warm, traditional." },
  { id: "geometric",         name: "Geometric",         headline: "DM Sans",             body: "Inter",         sample: "Balanced, friendly, versatile." },
  { id: "editorial-bold",    name: "Editorial Bold",    headline: "Bricolage Grotesque", body: "Inter",         sample: "Loud, opinionated, magazine-forward." },
  { id: "specific-fonts",    name: "I have specific fonts", headline: "TBD",             body: "TBD",           sample: "You already have brand fonts — we'll use them." },
  { id: "custom",            name: "Custom",            headline: "Inter",               body: "Inter",         sample: "Recommend a pairing — tell us the vibe below." },
  { id: "other",             name: "Other",             headline: "Georgia",             body: "Inter",         sample: "Something specific in mind — describe it below." },
];

// Visual identity direction
export const VISUAL_STYLES = [
  { id: "photo-forward", title: "Photography-Forward",  desc: "Documentary-style photography drives the identity." },
  { id: "illustration",  title: "Illustration-Forward", desc: "Custom illustration carries the tone and warmth." },
  { id: "iconographic",  title: "Iconographic",         desc: "Rich icon system does the heavy lifting." },
  { id: "minimal",       title: "Minimal Editorial",    desc: "Typography and grid alone; imagery kept quiet." },
  { id: "pattern",       title: "Pattern & Motif",      desc: "Repeating motifs signal the brand." },
  { id: "3d",            title: "3D / Motion",          desc: "3D renders and motion lead the identity." },
];

// Logo direction
export const LOGO_DIRECTIONS = [
  { id: "wordmark",   title: "Wordmark",         desc: "Name-only, typographic mark." },
  { id: "combo",      title: "Icon + Wordmark",  desc: "Symbol paired with the name." },
  { id: "monogram",   title: "Monogram",         desc: "Initial-based mark, compact and versatile." },
  { id: "emblem",     title: "Emblem / Seal",    desc: "Contained crest or seal, ceremonial weight." },
  { id: "unsure",     title: "Not sure yet",     desc: "Recommend a direction based on the brief." },
];

export const PROJECT_TIMELINES = [
  "ASAP (< 2 weeks)", "2–4 weeks", "1–2 months", "3+ months", "Flexible",
];

export const BUDGET_RANGES = [
  "Under $1k", "$1k – $3k", "$3k – $7k", "$7k – $15k", "$15k+", "Not sure yet",
];

// -----------------------------------------------------------------------
// Steps
// -----------------------------------------------------------------------
export const STEPS = [
  // -------------------- Step 1: Client Basics --------------------
  {
    id: "basics",
    section: "basics",
    heading: () => "Let's start with the basics",
    subtitle: () =>
      "A few essentials so we know who we're building for and how to reach you.",
    fields: [
      {
        id: "fullName",
        label: "Your Full Name",
        type: "text",
        placeholder: "Jane Doe",
        required: true,
      },
      {
        id: "businessName",
        label: "Business / Brand Name",
        type: "text",
        placeholder: "Acme Studio",
        required: true,
      },
      {
        id: "email",
        label: "Email",
        type: "text",
        inputType: "email",
        placeholder: "jane@example.com",
        required: true,
      },
      {
        id: "phone",
        label: "Phone Number",
        type: "text",
        inputType: "tel",
        placeholder: "+1 555 123 4567",
        required: true,
      },
      {
        id: "website",
        label: "Existing Website",
        subLabel: "Optional",
        type: "text",
        inputType: "url",
        placeholder: "https://…",
        required: false,
      },
      {
        id: "location",
        label: "City / Country",
        subLabel: "Optional",
        type: "text",
        placeholder: "Dubai, UAE",
        required: false,
      },
    ],
  },

  // -------------------- Step 2: Business Category --------------------
  {
    id: "category",
    section: "category",
    heading: () => "Which best describes your business?",
    subtitle: () =>
      "Pick the category that fits. The next step's options adapt to your choice.",
    fields: [
      {
        id: "category",
        label: null,
        type: "single-tile",
        options: CATEGORIES,
        required: true,
      },
    ],
  },

  // -------------------- Step 3: Sub-Category --------------------
  {
    id: "subcategory",
    section: "subcategory",
    heading: (a) =>
      a?.category?.title
        ? `${a.category.title} — narrow it down`
        : "Choose a sub-category",
    subtitle: () =>
      "Pick the sub-category that most closely matches your business.",
    fields: [
      {
        id: "subCategory",
        label: null,
        type: "single-tile",
        compact: true,
        options: (a) =>
          (SUB_CATEGORIES[a?.category?.id] || []).map((t) => ({ id: t, title: t })),
        emptyState: {
          title: "No category selected",
          message: "Please go back and choose a business category first.",
        },
        required: true,
      },
    ],
  },

  // -------------------- Step 4: About the Business --------------------
  {
    id: "about",
    section: "about",
    heading: (a) =>
      a?.businessName ? `About ${a.businessName}` : "About the business",
    subtitle: () =>
      "Tell us what the business does and what makes it different — the more context, the better the brand.",
    fields: [
      {
        id: "businessDescription",
        label: "What does the business do?",
        type: "textarea",
        placeholder: "In a sentence or two — what you sell or the service you provide.",
        required: true,
      },
      {
        id: "uniqueValue",
        label: "What makes it different?",
        subLabel: "Optional",
        type: "textarea",
        placeholder: "Your unfair advantage, unique angle, or the one thing customers love.",
        required: false,
      },
      {
        id: "yearsEstablished",
        label: "How long has it existed?",
        type: "single-pill",
        options: [
          { id: "new",         title: "Not launched yet" },
          { id: "under-1",     title: "Under 1 year" },
          { id: "1-3",         title: "1–3 years" },
          { id: "3-plus",      title: "3+ years" },
        ],
        required: true,
      },
    ],
  },

  // -------------------- Step 5: Audience & Goals --------------------
  {
    id: "audience",
    section: "audience",
    heading: () => "Audience & brand goals",
    subtitle: () =>
      "Who are we designing for, and what should this brand help you achieve?",
    fields: [
      {
        id: "targetAudience",
        label: "Who is the target audience?",
        type: "textarea",
        placeholder: "Age range, demographic, buying habits, where they hang out…",
        required: true,
      },
      {
        id: "brandGoals",
        label: "What are the goals for this brand?",
        hint: "Select all that apply",
        type: "multi-pill",
        options: BRAND_GOALS.map((t) => ({ id: t, title: t })),
        required: true,
        min: 1,
      },
      {
        id: "competitors",
        label: "Brands you admire or compete with",
        subLabel: "Optional",
        type: "textarea",
        placeholder: "Names, links, or a short note on why they resonate.",
        required: false,
      },
    ],
  },

  // -------------------- Step 6: Services Required --------------------
  {
    id: "services",
    section: "services",
    heading: () => "What do you need from Nanolix Digital?",
    subtitle: () =>
      "Select the services you'd like included in the scope. You can select more than one.",
    fields: [
      {
        id: "servicesRequired",
        label: "Services required",
        hint: "Select all that apply",
        type: "multi-tile",
        compact: true,
        options: SERVICES_OFFERED,
        required: true,
        min: 1,
      },
      {
        id: "timeline",
        label: "Project timeline",
        type: "single-pill",
        options: PROJECT_TIMELINES.map((t) => ({ id: t, title: t })),
        required: true,
      },
      {
        id: "budget",
        label: "Approximate budget",
        subLabel: "Optional — helps us scope realistically",
        type: "single-pill",
        options: BUDGET_RANGES.map((t) => ({ id: t, title: t })),
        required: false,
      },
    ],
  },

  // -------------------- Step 7: Brand Personality --------------------
  {
    id: "personality",
    section: "personality",
    heading: () => "Brand personality",
    subtitle: () =>
      "Pick the traits that describe how the brand should feel, and the voice it should speak in.",
    fields: [
      {
        id: "personalityTraits",
        label: "Brand personality traits",
        hint: "Pick 3–6",
        type: "multi-pill",
        options: PERSONALITY_TRAITS.map((t) => ({ id: t, title: t })),
        required: true,
        min: 3,
      },
      {
        id: "brandVoice",
        label: "Primary brand voice",
        type: "single-tile",
        options: BRAND_VOICE,
        required: true,
      },
    ],
  },

  // -------------------- Step 8: Colour Palette --------------------
  {
    id: "palette",
    section: "palette",
    heading: () => "Colour preferences",
    subtitle: () =>
      "Pick a palette that resonates — or tell us you already have brand colours.",
    fields: [
      {
        id: "palette",
        label: null,
        type: "palette-select",
        options: COLOR_PALETTES,
        required: true,
      },
      {
        id: "paletteCustomInput",
        label: "Describe your colour palette",
        subLabel: "Hex codes, mood, references — anything that helps",
        type: "textarea",
        placeholder: "e.g., primary #FF6A1F, warm cream background, deep navy accent…",
        required: true,
        showWhen: (a) => a.palette?.id === "custom" || a.palette?.id === "other",
      },
      {
        id: "colorNotes",
        label: "Colours to avoid, or must-have hex codes",
        subLabel: "Optional",
        type: "textarea",
        placeholder: "e.g. avoid pastels; primary must be #FF6A1F…",
        required: false,
      },
    ],
  },

  // -------------------- Step 9: Typography --------------------
  {
    id: "fonts",
    section: "fonts",
    heading: () => "Typography direction",
    subtitle: () => "Pick a font pairing that matches the brand's voice.",
    fields: [
      {
        id: "fontPair",
        label: null,
        type: "font-select",
        options: FONT_PAIRS,
        required: true,
      },
      {
        id: "fontCustomInput",
        label: "Describe your typography preferences",
        subLabel: "Font names, style references, or the feeling you're after",
        type: "textarea",
        placeholder: "e.g., a bold geometric display with a humanist body — think Söhne or Neue Haas Grotesk…",
        required: true,
        showWhen: (a) => a.fontPair?.id === "custom" || a.fontPair?.id === "other",
      },
    ],
  },

  // -------------------- Step 10: Visual Style --------------------
  {
    id: "visual",
    section: "visual",
    heading: () => "Visual style",
    subtitle: () => "Choose the primary direction the identity should lean into.",
    fields: [
      {
        id: "visualStyle",
        label: null,
        type: "single-tile",
        options: VISUAL_STYLES,
        required: true,
      },
      {
        id: "visualNotes",
        label: "References or things to keep in mind",
        subLabel: "Optional",
        type: "textarea",
        placeholder: "Links to brands, Pinterest boards, moodboard references…",
        required: false,
      },
    ],
  },

  // -------------------- Step 11: Logo & Assets --------------------
  {
    id: "logo",
    section: "logo",
    heading: () => "Logo & existing assets",
    subtitle: () =>
      "Tell us the logo direction and share anything you already have — old logo, guidelines, imagery.",
    fields: [
      {
        id: "logoDirection",
        label: "Logo direction",
        type: "single-tile",
        options: LOGO_DIRECTIONS,
        required: true,
      },
      {
        id: "logoUpload",
        label: "Existing logo",
        subLabel: "Optional — SVG, PNG, JPG, WebP, or PDF",
        type: "logo-upload",
        required: false,
      },
      {
        id: "existingAssets",
        label: "Other existing brand assets",
        subLabel: "Optional",
        type: "textarea",
        placeholder: "Links to Drive / Dropbox with existing brand assets, photography, brand book…",
        required: false,
      },
      {
        id: "additionalNotes",
        label: "Anything else we should know?",
        subLabel: "Optional",
        type: "textarea",
        placeholder: "Constraints, deadlines, stakeholders, anything we haven't asked…",
        required: false,
      },
    ],
  },

  // -------------------- Step 12: Review --------------------
  {
    id: "review",
    section: "review",
    heading: () => "Review your brief",
    subtitle: () =>
      "Take a look and edit anything before sending it to the Nanolix Digital team.",
    fields: [{ id: "__review", type: "review" }],
  },
];

// Helper: get visible fields for a step given current answers.
export function visibleFieldsFor(step, answers) {
  return step.fields.filter((f) => !f.showWhen || f.showWhen(answers));
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s\-().]{6,}$/;
const URL_RE = /^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/i;

// Helper: is a given step complete based on required fields?
export function isStepValid(step, answers) {
  const visible = visibleFieldsFor(step, answers);
  for (const f of visible) {
    if (!f.required) continue;
    const v = answers[f.id];
    if (f.type === "multi-tile" || f.type === "multi-pill") {
      if (!Array.isArray(v) || v.length < (f.min || 1)) return false;
    } else if (f.type === "text" || f.type === "textarea") {
      if (!v || !v.trim()) return false;
      if (f.inputType === "email" && !EMAIL_RE.test(v.trim())) return false;
      if (f.inputType === "tel" && !PHONE_RE.test(v.trim())) return false;
      if (f.inputType === "url" && !URL_RE.test(v.trim())) return false;
    } else {
      if (v == null || v === "") return false;
    }
  }
  return true;
}

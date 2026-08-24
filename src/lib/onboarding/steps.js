// Onboarding flow — structure inspired by
// https://political-brand-onboarding-react-three.vercel.app/
// Sections: 9. Values are read by the client to render fields.
// Field types:
//   - "single-tile"  — one large card per option (radio, icon + title + desc)
//   - "single-pill"  — compact pill row (radio)
//   - "multi-tile"   — multi-select tile grid
//   - "multi-pill"   — multi-select pill row
//   - "text"         — single-line text
//   - "textarea"     — multi-line text
//   - "state-select" — US state grid (single-select)
//   - "logo-upload"  — file input + notes textarea

export const SECTIONS = [
  { id: "basics",       title: "Candidate Basics",   short: "Basics" },
  { id: "profile",      title: "Candidate Profile",  short: "Profile" },
  { id: "brand-core",   title: "Brand Core",         short: "Core" },
  { id: "brand-dir",    title: "Brand Direction",    short: "Direction" },
  { id: "palette",      title: "Color Palette",      short: "Colors" },
  { id: "fonts",        title: "Font Selection",     short: "Fonts" },
  { id: "visual",       title: "Visual Identity",    short: "Visual" },
  { id: "logo",         title: "Logo",               short: "Logo" },
  { id: "review",       title: "Review",             short: "Review" },
];

// Brand type — used to drive step 1's conditional reveal
export const BRAND_TYPES = [
  { id: "candidate",   title: "Candidate",         desc: "An individual running for office" },
  { id: "party",       title: "Party / Movement",  desc: "A party, coalition, or political organization" },
  { id: "pac",         title: "PAC / Super PAC",   desc: "A political action or independent-expenditure committee" },
  { id: "nonprofit",   title: "Nonprofit",         desc: "A 501(c)(3), (c)(4), (c)(6), 527, or similar org" },
];

export const OFFICES = [
  "City Council", "County", "State House", "State Senate",
  "US Congress", "US Senate", "Governor", "Other",
];

export const ELECTION_CYCLES = ["2026", "2027", "2028", "2029"];
export const RACE_FOCUS = ["Primary Election", "General Election"];
export const CANDIDATE_TYPES = ["First-Time Candidate", "Incumbent", "Challenger"];
export const PARTY_AFFILIATIONS = ["Republican", "Democrat", "Independent", "Other"];

export const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA",
  "HI","ID","IL","IN","IA","KS","KY","LA","ME","MD",
  "MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC",
  "SD","TN","TX","UT","VT","VA","WA","WV","WI","WY",
];

export const PROFESSIONAL_BACKGROUNDS = [
  "Military", "Law Enforcement", "Business Owner", "Attorney",
  "Medical", "Agriculture", "Education", "Faith Leader",
  "Public Service", "Blue Collar", "Tech / Engineering", "Other",
];

export const POLICY_PRIORITIES = [
  "Border Security", "Economy / Jobs", "2nd Amendment", "Pro-Life",
  "Election Integrity", "Education Reform", "Veterans", "Law & Order",
  "Energy Independence", "Healthcare", "Tax Reform", "Religious Liberty",
  "Gov. Accountability", "Infrastructure", "Agriculture", "Other",
];

// Brand archetypes for step 3 (single select tile with rich content)
export const BRAND_CORES = [
  {
    id: "commander",
    title: "Commander",
    tagline: "Strength & Authority",
    quote: "Lead from the front.",
    desc: "For candidates who project decisive strength, authority, and unwavering conviction in uncertain times.",
    best: "Military, veterans, law enforcement backgrounds; high-stakes national/international races.",
  },
  {
    id: "patriot",
    title: "Patriot",
    tagline: "Heritage & Values",
    quote: "Defend what was built.",
    desc: "For candidates who carry something worth — faith, family, constitutional conviction, heritage.",
    best: "Legacy families, established community leaders; constitutional originalists; faith-focused constituencies.",
  },
  {
    id: "reformer",
    title: "Reformer",
    tagline: "Disruption & Change",
    quote: "Break what's broken. Build what's next.",
    desc: "For the candidate who's done being polite about a broken system. Disciplined rage channeled into action.",
    best: "Tech outsiders, primary challengers, populist candidates; anti-establishment campaigns.",
  },
  {
    id: "community-first",
    title: "Community First",
    tagline: "Neighbors & Service",
    quote: "One of you. For all of you.",
    desc: "For the candidate who leads by listening. The neighbor who stepped forward because they know the names.",
    best: "Local business owners, mayors, school-board candidates; downticket races that live and die on trust.",
  },
  {
    id: "executive",
    title: "Executive",
    tagline: "Results & Precision",
    quote: "Results, not rhetoric.",
    desc: "For the candidate who governs by spreadsheet. Competence, precision, and quiet confidence from knowing the numbers.",
    best: "CFOs, founders, high-income districts; strategists; policy analysts. Lanes: policy wonks; think-tank backed.",
  },
  {
    id: "non-partisan",
    title: "Non-Partisan",
    tagline: "Balance & Common Ground",
    quote: "Common sense. Common ground.",
    desc: "For the candidate running neutral or swing districts where overt partisan colors and imagery would cost votes.",
    best: "Swing districts; split-ticket areas; unaffiliated / independent races.",
  },
];

// Sub-directions per Brand Core (Step 4 — conditional on step 3)
export const BRAND_DIRECTIONS = {
  commander: [
    { id: "cmd-forge",  title: "The Forge",      desc: "Industrial strength. Steel-tempered visual language." },
    { id: "cmd-tactic", title: "The Tactician",  desc: "Precision, planning, controlled restraint." },
    { id: "cmd-shield", title: "The Shield",     desc: "Protection, defense, unshakeable steadiness." },
  ],
  patriot: [
    { id: "pat-classic",  title: "Classic Americana",  desc: "Traditional palette, timeless typographic voice." },
    { id: "pat-heritage", title: "Living Heritage",    desc: "Modern take on legacy — warm, considered, human." },
    { id: "pat-founding", title: "Founding Ideal",     desc: "Weighty, considered, quiet reverence for history." },
  ],
  reformer: [
    { id: "ref-signal",   title: "Signal Break",  desc: "High-contrast, disruptive, movement-forward." },
    { id: "ref-grit",     title: "Grit & Grain",  desc: "Raw, direct, unpolished but intentional." },
    { id: "ref-uprise",   title: "Uprise",        desc: "Energetic, populist, momentum-focused." },
  ],
  "community-first": [
    { id: "com-porch",    title: "Porch & Table", desc: "Warm, familiar, neighborhood scale." },
    { id: "com-mainst",   title: "Main Street",   desc: "Local business, everyday craft, plainspoken." },
    { id: "com-square",   title: "Town Square",   desc: "Civic, gathered, quietly optimistic." },
  ],
  executive: [
    { id: "exe-brief",    title: "The Brief",       desc: "Editorial clarity, spreadsheet confidence." },
    { id: "exe-signal",   title: "Clear Signal",    desc: "Data-forward, precise, no noise." },
    { id: "exe-atrium",   title: "Atrium",          desc: "Modern institutional, considered restraint." },
  ],
  "non-partisan": [
    { id: "np-bridge",    title: "Bridge",          desc: "Neutral palette, symmetry, common ground." },
    { id: "np-open",      title: "Open Field",      desc: "Airy, generous, non-tribal." },
    { id: "np-compass",   title: "Compass",         desc: "Direction over ideology, careful and clear." },
  ],
};

// Preset color palettes — Step 5
export const COLOR_PALETTES = [
  { id: "classic-red-white-blue", name: "Classic Patriot",  colors: ["#1B2A4E", "#B0233B", "#F4F4F1", "#111111"], desc: "Deep navy, campaign red, cream, ink." },
  { id: "modern-blue",            name: "Modern Republic",  colors: ["#0F2A46", "#1F73C4", "#E7EEF7", "#111111"], desc: "Contemporary blues, professional and clear." },
  { id: "warm-earth",             name: "Warm Earth",       colors: ["#2E2A22", "#B26E3C", "#F1E9DA", "#111111"], desc: "Grounded, heritage-forward, hand-crafted." },
  { id: "hi-contrast-mono",       name: "High Contrast",    colors: ["#000000", "#FFFFFF", "#FF3B30", "#111111"], desc: "Bold, direct, disruptive." },
  { id: "midnight-signal",        name: "Midnight Signal",  colors: ["#0B0E14", "#3E7CB1", "#C9CFDA", "#FF9F1C"], desc: "Editorial dark with a signal accent." },
];

// Font pairs — Step 6
export const FONT_PAIRS = [
  { id: "classic-editorial", name: "Classic Editorial",  headline: "Playfair Display", body: "Inter",         sample: "Serif with authority." },
  { id: "modern-sans",       name: "Modern Sans",         headline: "Space Grotesk",    body: "Onest",         sample: "Clean, contemporary, precise." },
  { id: "civic-slab",        name: "Civic Slab",          headline: "Bitter",           body: "Source Sans 3", sample: "Trustworthy, plainspoken, institutional." },
  { id: "heritage",          name: "Heritage",            headline: "Cormorant Garamond", body: "Lora",       sample: "Considered, warm, traditional." },
  { id: "signal",            name: "Signal",              headline: "Bricolage Grotesque", body: "Inter",     sample: "Loud, disruptive, movement-first." },
];

// Visual identity direction — Step 7
export const VISUAL_STYLES = [
  { id: "photo-forward",  title: "Photography-Forward", desc: "Documentary-style photography drives the identity." },
  { id: "illustration",   title: "Illustration-Forward", desc: "Custom illustration carries the tone and warmth." },
  { id: "iconographic",   title: "Iconographic",        desc: "Rich icon system does the heavy lifting." },
  { id: "minimal",        title: "Minimal Editorial",    desc: "Typography and grid alone; no imagery required." },
  { id: "pattern",        title: "Pattern & Motif",      desc: "Repeating motifs signal the movement." },
];

// Logo direction — Step 8
export const LOGO_DIRECTIONS = [
  { id: "wordmark",     title: "Wordmark",         desc: "Name-only, typographic mark." },
  { id: "combo",        title: "Icon + Wordmark",  desc: "Symbol paired with the name." },
  { id: "monogram",     title: "Monogram",         desc: "Initial-based mark, compact and versatile." },
  { id: "emblem",       title: "Emblem / Seal",    desc: "Contained crest or seal, ceremonial in weight." },
];

// Assembled step definitions
// NOTE: `type: "composite"` means a step contains several field groups
// rendered in sequence. `hidden` is a function of the whole answers object.
export const STEPS = [
  // -------------------- Step 1: Candidate Basics --------------------
  {
    id: "basics",
    section: "basics",
    heading: (a) =>
      a?.brandType?.title
        ? `${a.brandType.title} Basics`
        : "Let's Get Started",
    subtitle: (a) =>
      a?.brandType
        ? "Let's start with the essentials: who's running, and what are they running for?"
        : "First — tell us who this brand is for.",
    fields: [
      {
        id: "brandType",
        label: "Who is this brand for?",
        type: "single-tile",
        options: BRAND_TYPES,
        required: true,
      },
      // The following are only shown once brandType is selected AND it is candidate/party
      {
        id: "fullName",
        label: "Full Legal Name",
        type: "text",
        placeholder: "Jane Doe",
        required: true,
        showWhen: (a) => a.brandType?.id === "candidate" || a.brandType?.id === "party",
      },
      {
        id: "office",
        label: "Office You're Seeking",
        type: "single-tile",
        compact: true,
        options: OFFICES.map((o) => ({ id: o, title: o })),
        required: true,
        showWhen: (a) => a.brandType?.id === "candidate",
      },
      {
        id: "state",
        label: "Select Your State",
        type: "state-select",
        required: true,
        showWhen: (a) => a.brandType?.id === "candidate" || a.brandType?.id === "party",
      },
      {
        id: "district",
        label: "District",
        subLabel: "Optional",
        type: "text",
        placeholder: "e.g., CA-12",
        required: false,
        showWhen: (a) => a.brandType?.id === "candidate",
      },
      {
        id: "cycle",
        label: "Election Cycle",
        type: "single-pill",
        options: ELECTION_CYCLES.map((c) => ({ id: c, title: c })),
        required: true,
        showWhen: (a) => a.brandType?.id === "candidate" || a.brandType?.id === "party",
      },
      {
        id: "raceFocus",
        label: "Race Focus",
        type: "single-pill",
        options: RACE_FOCUS.map((c) => ({ id: c, title: c })),
        required: true,
        showWhen: (a) => a.brandType?.id === "candidate",
      },
      {
        id: "candidateType",
        label: "Candidate Type",
        type: "single-pill",
        options: CANDIDATE_TYPES.map((c) => ({ id: c, title: c })),
        required: true,
        showWhen: (a) => a.brandType?.id === "candidate",
      },
      {
        id: "party",
        label: "Party Affiliation",
        type: "single-pill",
        options: PARTY_AFFILIATIONS.map((p) => ({ id: p, title: p })),
        required: true,
        showWhen: (a) => a.brandType?.id === "candidate" || a.brandType?.id === "party",
      },
    ],
  },

  // -------------------- Step 2: Candidate Profile --------------------
  {
    id: "profile",
    section: "profile",
    heading: (a) => (a?.fullName ? `${a.fullName}'s Profile` : "Profile"),
    subtitle: () =>
      "Your background and priorities shape your brand. Select what defines you.",
    fields: [
      {
        id: "backgrounds",
        label: "Professional Background",
        hint: "Select all that apply",
        type: "multi-tile",
        compact: true,
        options: PROFESSIONAL_BACKGROUNDS.map((t) => ({ id: t, title: t })),
        required: true,
        min: 1,
      },
      {
        id: "priorities",
        label: "Policy Priorities",
        hint: "Select all that apply",
        type: "multi-pill",
        options: POLICY_PRIORITIES.map((t) => ({ id: t, title: t })),
        required: true,
        min: 1,
      },
    ],
  },

  // -------------------- Step 3: Brand Core --------------------
  {
    id: "brand-core",
    section: "brand-core",
    heading: () => "Choose Your Brand Core",
    subtitle: () =>
      "The defining moment. Select the brand archetype that best represents the candidate's identity and campaign.",
    fields: [
      {
        id: "brandCore",
        label: null,
        type: "single-tile",
        variant: "rich",
        options: BRAND_CORES,
        required: true,
      },
    ],
  },

  // -------------------- Step 4: Brand Direction --------------------
  {
    id: "brand-dir",
    section: "brand-dir",
    heading: () => "Sub-Direction",
    subtitle: () => "Refine your brand personality.",
    fields: [
      {
        id: "brandDirection",
        label: null,
        type: "single-tile",
        options: (a) => BRAND_DIRECTIONS[a.brandCore?.id] || [],
        emptyState: {
          title: "No Brand Core selected",
          message: "Please go back and choose a Brand Core first.",
        },
        required: true,
      },
    ],
  },

  // -------------------- Step 5: Color Palette --------------------
  {
    id: "palette",
    section: "palette",
    heading: () => "Color Palette",
    subtitle: () =>
      "Choose the colors that will define your campaign's visual identity.",
    fields: [
      {
        id: "palette",
        label: null,
        type: "palette-select",
        options: COLOR_PALETTES,
        required: true,
      },
    ],
  },

  // -------------------- Step 6: Font Selection --------------------
  {
    id: "fonts",
    section: "fonts",
    heading: () => "Choose Your Fonts",
    subtitle: () => "Select a typography style for your campaign brand.",
    fields: [
      {
        id: "fontPair",
        label: null,
        type: "font-select",
        options: FONT_PAIRS,
        required: true,
      },
    ],
  },

  // -------------------- Step 7: Visual Identity --------------------
  {
    id: "visual",
    section: "visual",
    heading: () => "Visual Identity",
    subtitle: () => "Pick the primary direction that will carry the identity.",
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
        label: "Notes",
        subLabel: "Optional",
        type: "textarea",
        placeholder: "Anything you'd like the design team to know…",
        required: false,
      },
    ],
  },

  // -------------------- Step 8: Logo --------------------
  {
    id: "logo",
    section: "logo",
    heading: () => "Logo",
    subtitle: () => "Pick a direction and share anything you already have.",
    fields: [
      {
        id: "logoDirection",
        label: "Direction",
        type: "single-tile",
        options: LOGO_DIRECTIONS,
        required: true,
      },
      {
        id: "logoUpload",
        label: "Existing logo",
        subLabel: "Optional",
        type: "logo-upload",
        required: false,
      },
      {
        id: "logoNotes",
        label: "Notes",
        subLabel: "Optional",
        type: "textarea",
        placeholder: "Constraints, references, or history for the mark…",
        required: false,
      },
    ],
  },

  // -------------------- Step 9: Review --------------------
  {
    id: "review",
    section: "review",
    heading: () => "Review",
    subtitle: () => "Confirm your answers before submitting.",
    fields: [{ id: "__review", type: "review" }],
  },
];

// Helper: get visible fields for a step given current answers.
export function visibleFieldsFor(step, answers) {
  return step.fields.filter((f) => !f.showWhen || f.showWhen(answers));
}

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
    } else {
      if (v == null || v === "") return false;
    }
  }
  return true;
}

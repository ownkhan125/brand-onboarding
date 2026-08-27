// Canonical mapping: Nanolix Digital Onboarding field id -> GoHighLevel destination.
//
// Shared by:
//   - src/app/api/onboarding/submit/route.js  (runtime)
//   - scripts/ghl-setup-custom-fields.mjs     (provisioning)
//
// GHL requires custom-field names to be unique per location, so every mapped
// name is prefixed with its section where the base label might collide.

const CATEGORIES = [
  "E-Commerce", "SaaS / App", "Services / Agency",
  "Restaurant / Hospitality", "Personal Brand", "Nonprofit / Community",
];

const YEARS_ESTABLISHED = [
  "Not launched yet", "Under 1 year", "1–3 years", "3+ years",
];

const BRAND_GOALS = [
  "Launch a new brand", "Rebrand / refresh existing", "Enter a new market",
  "Raise perceived quality", "Attract a new audience", "Improve conversion",
  "Stand out from competitors", "Prepare for investors", "Support a product launch",
  "Other",
];

const SERVICES_OFFERED = [
  "Logo Design", "Full Brand Identity", "Brand Guidelines",
  "Website Design", "Website Development", "UI/UX Design",
  "Mobile App Design", "E-Commerce Store", "Social Media Kit",
  "Packaging Design", "Rebrand / Refresh", "Other",
];

const PROJECT_TIMELINES = [
  "ASAP (< 2 weeks)", "2–4 weeks", "1–2 months", "3+ months", "Flexible",
];

const BUDGET_RANGES = [
  "Under $1k", "$1k – $3k", "$3k – $7k", "$7k – $15k", "$15k+", "Not sure yet",
];

const PERSONALITY_TRAITS = [
  "Modern", "Classic", "Bold", "Minimal", "Playful", "Serious",
  "Luxurious", "Approachable", "Trustworthy", "Innovative", "Elegant",
  "Energetic", "Warm", "Sophisticated", "Youthful", "Premium",
];

const BRAND_VOICES = [
  "Professional", "Friendly", "Bold", "Playful", "Authoritative", "Inspirational",
];

const COLOR_PALETTES = [
  "Midnight Signal", "Monochrome", "Warm Earth", "Fresh Mint",
  "Sunset Coral", "Royal Navy", "I'll share my own", "Custom", "Other",
];

const FONT_PAIRS = [
  "Modern Sans", "Classic Editorial", "Heritage", "Geometric",
  "Editorial Bold", "I have specific fonts", "Custom", "Other",
];

const VISUAL_STYLES = [
  "Photography-Forward", "Illustration-Forward", "Iconographic",
  "Minimal Editorial", "Pattern & Motif", "3D / Motion",
];

const LOGO_DIRECTIONS = [
  "Wordmark", "Icon + Wordmark", "Monogram", "Emblem / Seal", "Not sure yet",
];

// Standard contact-field mappings (never become custom fields).
export const STANDARD_FIELDS = [
  { formId: "fullName", standard: "name"  },
  { formId: "email",    standard: "email" },
  { formId: "phone",    standard: "phone" },
];

// Custom-field specs. `name` MUST match the visible form question in GHL.
// `extract(answers)` returns the value to send (string or string[]).
export const CUSTOM_FIELDS = [
  {
    formId: "businessName",
    name: "Business Name",
    dataType: "TEXT",
    extract: (a) => a?.businessName || "",
  },
  {
    formId: "website",
    name: "Existing Website",
    dataType: "TEXT",
    extract: (a) => a?.website || "",
  },
  {
    formId: "location",
    name: "Location",
    dataType: "TEXT",
    extract: (a) => a?.location || "",
  },
  {
    formId: "category",
    name: "Business Category",
    dataType: "SINGLE_OPTIONS",
    options: CATEGORIES,
    extract: (a) => a?.category?.title,
  },
  {
    formId: "subCategory",
    name: "Business Sub-Category",
    dataType: "TEXT",
    extract: (a) => a?.subCategory?.title || "",
  },
  {
    formId: "businessDescription",
    name: "Business Description",
    dataType: "LARGE_TEXT",
    extract: (a) => a?.businessDescription || "",
  },
  {
    formId: "uniqueValue",
    name: "Unique Value",
    dataType: "LARGE_TEXT",
    extract: (a) => a?.uniqueValue || "",
  },
  {
    formId: "yearsEstablished",
    name: "Years Established",
    dataType: "SINGLE_OPTIONS",
    options: YEARS_ESTABLISHED,
    extract: (a) => a?.yearsEstablished?.title,
  },
  {
    formId: "targetAudience",
    name: "Target Audience",
    dataType: "LARGE_TEXT",
    extract: (a) => a?.targetAudience || "",
  },
  {
    formId: "brandGoals",
    name: "Brand Goals",
    dataType: "MULTIPLE_OPTIONS",
    options: BRAND_GOALS,
    extract: (a) => (Array.isArray(a?.brandGoals) ? a.brandGoals.map((x) => x.title) : []),
  },
  {
    formId: "competitors",
    name: "Competitors / Admired Brands",
    dataType: "LARGE_TEXT",
    extract: (a) => a?.competitors || "",
  },
  {
    formId: "servicesRequired",
    name: "Services Required",
    dataType: "MULTIPLE_OPTIONS",
    options: SERVICES_OFFERED,
    extract: (a) => (Array.isArray(a?.servicesRequired) ? a.servicesRequired.map((x) => x.title) : []),
  },
  {
    formId: "timeline",
    name: "Project Timeline",
    dataType: "SINGLE_OPTIONS",
    options: PROJECT_TIMELINES,
    extract: (a) => a?.timeline?.title,
  },
  {
    formId: "budget",
    name: "Project Budget",
    dataType: "SINGLE_OPTIONS",
    options: BUDGET_RANGES,
    extract: (a) => a?.budget?.title,
  },
  {
    formId: "personalityTraits",
    name: "Brand Personality Traits",
    dataType: "MULTIPLE_OPTIONS",
    options: PERSONALITY_TRAITS,
    extract: (a) => (Array.isArray(a?.personalityTraits) ? a.personalityTraits.map((x) => x.title) : []),
  },
  {
    formId: "brandVoice",
    name: "Brand Voice",
    dataType: "SINGLE_OPTIONS",
    options: BRAND_VOICES,
    extract: (a) => a?.brandVoice?.title,
  },
  {
    formId: "palette",
    name: "Colour Palette",
    dataType: "SINGLE_OPTIONS",
    options: COLOR_PALETTES,
    extract: (a) => a?.palette?.name,
  },
  {
    formId: "paletteCustomInput",
    name: "Custom Colour Palette",
    dataType: "LARGE_TEXT",
    extract: (a) => a?.paletteCustomInput || "",
  },
  {
    formId: "colorNotes",
    name: "Colour Notes",
    dataType: "LARGE_TEXT",
    extract: (a) => a?.colorNotes || "",
  },
  {
    formId: "fontPair",
    name: "Typography",
    dataType: "SINGLE_OPTIONS",
    options: FONT_PAIRS,
    extract: (a) => a?.fontPair?.name,
  },
  {
    formId: "fontCustomInput",
    name: "Custom Typography",
    dataType: "LARGE_TEXT",
    extract: (a) => a?.fontCustomInput || "",
  },
  {
    formId: "visualStyle",
    name: "Visual Style",
    dataType: "SINGLE_OPTIONS",
    options: VISUAL_STYLES,
    extract: (a) => a?.visualStyle?.title,
  },
  {
    formId: "visualNotes",
    name: "Visual Style Notes",
    dataType: "LARGE_TEXT",
    extract: (a) => a?.visualNotes || "",
  },
  {
    formId: "logoDirection",
    name: "Logo Direction",
    dataType: "SINGLE_OPTIONS",
    options: LOGO_DIRECTIONS,
    extract: (a) => a?.logoDirection?.title,
  },
  {
    formId: "logoUpload",
    name: "Existing Logo",
    dataType: "TEXT",
    extract: (a) => a?.logoUpload?.url || a?.logoUpload?.name || "",
  },
  {
    formId: "existingAssets",
    name: "Existing Brand Assets",
    dataType: "LARGE_TEXT",
    extract: (a) => a?.existingAssets || "",
  },
  {
    formId: "additionalNotes",
    name: "Additional Notes",
    dataType: "LARGE_TEXT",
    extract: (a) => a?.additionalNotes || "",
  },
];

// Split "Jane Q. Doe" -> { firstName: "Jane Q.", lastName: "Doe" }
export function splitName(full) {
  if (!full) return { firstName: "", lastName: "" };
  const parts = String(full).trim().split(/\s+/);
  if (parts.length === 1) return { firstName: parts[0], lastName: "" };
  return { firstName: parts.slice(0, -1).join(" "), lastName: parts[parts.length - 1] };
}

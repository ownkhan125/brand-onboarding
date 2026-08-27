"use client";

const isNonEmpty = (v) =>
  v != null &&
  v !== "" &&
  !(Array.isArray(v) && v.length === 0) &&
  !(typeof v === "object" && !Array.isArray(v) && Object.keys(v).length === 0);

function formatValue(v) {
  if (v == null || v === "") return "—";
  if (Array.isArray(v)) return v.map((x) => (typeof x === "object" ? x.title : x)).join(", ");
  if (typeof v === "object") {
    if (v.title) return v.title;
    if (v.name) return v.name;
    return JSON.stringify(v);
  }
  return String(v);
}

const DEFAULT_SUMMARY = [
  { section: "Client Basics", entries: [
    ["Full Name", "fullName"],
    ["Business Name", "businessName"],
    ["Email", "email"],
    ["Phone", "phone"],
    ["Website", "website"],
    ["Location", "location"],
  ]},
  { section: "Business Category", entries: [
    ["Category", "category"],
  ]},
  { section: "Sub-Category", entries: [
    ["Sub-Category", "subCategory"],
  ]},
  { section: "About the Business", entries: [
    ["Description", "businessDescription"],
    ["Unique Value", "uniqueValue"],
    ["Years Established", "yearsEstablished"],
  ]},
  { section: "Audience & Goals", entries: [
    ["Target Audience", "targetAudience"],
    ["Brand Goals", "brandGoals"],
    ["Competitors / Admired Brands", "competitors"],
  ]},
  { section: "Services Required", entries: [
    ["Services", "servicesRequired"],
    ["Timeline", "timeline"],
    ["Budget", "budget"],
  ]},
  { section: "Brand Personality", entries: [
    ["Traits", "personalityTraits"],
    ["Voice", "brandVoice"],
  ]},
  { section: "Colour Palette", entries: [
    ["Palette", "palette"],
    ["Custom Palette Notes", "paletteCustomInput"],
    ["Colour Notes", "colorNotes"],
  ]},
  { section: "Typography", entries: [
    ["Font Pair", "fontPair"],
    ["Custom Typography Notes", "fontCustomInput"],
  ]},
  { section: "Visual Style", entries: [
    ["Style", "visualStyle"],
    ["Notes", "visualNotes"],
  ]},
  { section: "Logo & Assets", entries: [
    ["Logo Direction", "logoDirection"],
    ["Uploaded Logo", "logoUpload"],
    ["Existing Assets", "existingAssets"],
    ["Additional Notes", "additionalNotes"],
  ]},
];

export function ReviewStep({ answers, onEdit, summary = DEFAULT_SUMMARY }) {
  return (
    <div className="space-y-4">
      {summary.map((g, gi) => {
        const rows = g.entries.filter(([, k]) => isNonEmpty(answers[k]));
        if (!rows.length) return null;
        return (
          <div key={g.section} className="rounded-[14px] border border-border bg-card p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-medium text-foreground">{g.section}</h3>
              <button
                type="button"
                onClick={() => onEdit(gi)}
                className="text-xs text-brand hover:text-brand-strong underline underline-offset-4"
              >
                Edit
              </button>
            </div>
            <dl className="grid gap-3 sm:grid-cols-2">
              {rows.map(([label, key]) => (
                <div key={key}>
                  <dt className="text-xs text-muted uppercase tracking-wide">{label}</dt>
                  <dd className="mt-1 text-sm text-foreground break-words">
                    {formatValue(answers[key])}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        );
      })}
    </div>
  );
}

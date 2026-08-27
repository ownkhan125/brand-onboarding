// Server-only helper that forwards a completed onboarding submission to the
// team's Google Apps Script Web App (see TEAM_GUIDE_SHEET_CONNECTION.md).
//
// The script's doPost() writes one row per submission, using the `niche`
// value to pick / create the destination tab. For Nanolix we use the
// business category as the niche so submissions are grouped by category.
//
// Payload shape (exact, per the guide):
//   {
//     secret:      string,           // optional shared secret
//     submittedAt: ISO8601,
//     niche:       string,           // decides the sheet tab
//     columns:     string[],         // header row
//     values:      (string|number)[],// row values in same order as columns
//     record:      { [column]: value }
//   }
//
// Env vars (read server-side only):
//   GOOGLESHEET_WEBAPP_URL       — the /exec URL of the deployed Apps Script
//   GOOGLESHEET_SECRET           — optional shared secret (matches Apps Script SECRET)
//   GOOGLE_SHEETS_WEBHOOK_URL    — legacy/guide-name fallback for the URL
//   GOOGLE_SHEETS_SECRET         — legacy/guide-name fallback for the secret

function sheetsUrl() {
  return (
    process.env.GOOGLESHEET_WEBAPP_URL ||
    process.env.GOOGLE_SHEETS_WEBHOOK_URL ||
    ""
  );
}

function sheetsSecret() {
  return (
    process.env.GOOGLESHEET_SECRET ||
    process.env.GOOGLE_SHEETS_SECRET ||
    ""
  );
}

export function sheetsConfigured() {
  return Boolean(sheetsUrl());
}

// Turn any answer value into a sheet-safe string.
function stringify(v) {
  if (v == null || v === "") return "";
  if (Array.isArray(v)) {
    return v
      .map((x) => (typeof x === "object" ? x.title || x.name || "" : String(x)))
      .filter(Boolean)
      .join(", ");
  }
  if (typeof v === "object") {
    // Uploaded logo carries name/url/size
    if (v.url || v.name || v.size) {
      const parts = [];
      if (v.name) parts.push(v.name);
      if (v.url) parts.push(v.url);
      return parts.join(" — ");
    }
    return v.title || v.name || JSON.stringify(v);
  }
  return String(v);
}

// Canonical column order — every onboarding field, plus meta columns.
// The Apps Script writes the header row the first time and then reuses it
// for every subsequent submission, so this order is effectively frozen
// per-tab once the sheet has data.
const COLUMN_SPEC = [
  ["Submitted At",              (a, meta) => meta.submittedAt],
  ["Full Name",                 (a) => a.fullName],
  ["Business Name",             (a) => a.businessName],
  ["Email",                     (a) => a.email],
  ["Phone",                     (a) => a.phone],
  ["Website",                   (a) => a.website],
  ["Location",                  (a) => a.location],
  ["Category",                  (a) => a.category],
  ["Sub-Category",              (a) => a.subCategory],
  ["Business Description",      (a) => a.businessDescription],
  ["Unique Value",              (a) => a.uniqueValue],
  ["Years Established",         (a) => a.yearsEstablished],
  ["Target Audience",           (a) => a.targetAudience],
  ["Brand Goals",               (a) => a.brandGoals],
  ["Competitors / Admired Brands", (a) => a.competitors],
  ["Services Required",         (a) => a.servicesRequired],
  ["Project Timeline",          (a) => a.timeline],
  ["Project Budget",            (a) => a.budget],
  ["Personality Traits",        (a) => a.personalityTraits],
  ["Brand Voice",               (a) => a.brandVoice],
  ["Colour Palette",            (a) => a.palette],
  ["Custom Colour Palette",     (a) => a.paletteCustomInput],
  ["Colour Notes",              (a) => a.colorNotes],
  ["Typography",                (a) => a.fontPair],
  ["Custom Typography",         (a) => a.fontCustomInput],
  ["Visual Style",              (a) => a.visualStyle],
  ["Visual Style Notes",        (a) => a.visualNotes],
  ["Logo Direction",            (a) => a.logoDirection],
  ["Uploaded Logo",             (a) => a.logoUpload],
  ["Existing Brand Assets",     (a) => a.existingAssets],
  ["Additional Notes",          (a) => a.additionalNotes],
];

export function buildSheetPayload(answers, meta = {}) {
  const submittedAt = meta.submittedAt || new Date().toISOString();
  const nicheRaw = answers?.category?.title || "General";
  const niche = String(nicheRaw).substring(0, 90);

  const columns = COLUMN_SPEC.map(([col]) => col);
  const values = COLUMN_SPEC.map(([, extract]) => stringify(extract(answers || {}, { ...meta, submittedAt })));
  const record = Object.fromEntries(columns.map((c, i) => [c, values[i]]));

  return {
    secret: sheetsSecret(),
    submittedAt,
    niche,
    columns,
    values,
    record,
  };
}

// Forwards the submission to the Apps Script webhook.
// Returns { ok, status?, tab?, error?, skipped? }. Never throws — the caller
// decides how to surface failures (this is a best-effort side channel).
export async function forwardToSheet(answers, meta = {}) {
  const url = sheetsUrl();
  if (!url) return { ok: false, skipped: true, error: "GOOGLESHEET_WEBAPP_URL not set" };

  const payload = buildSheetPayload(answers, meta);
  try {
    // Apps Script /exec URLs 302 → googleusercontent.com; follow redirects.
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow",
    });
    const text = await res.text();
    let body;
    try { body = text ? JSON.parse(text) : {}; } catch { body = { raw: text }; }
    if (!res.ok || body?.error) {
      return { ok: false, status: res.status, error: body?.error || `HTTP ${res.status}`, body };
    }
    return { ok: true, status: res.status, tab: body?.tab || payload.niche, body };
  } catch (err) {
    return { ok: false, error: String(err?.message || err) };
  }
}

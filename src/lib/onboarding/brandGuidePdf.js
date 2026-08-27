// Client-side Brand Guide PDF generator.
//
// Consumes the final `answers` object produced by the onboarding flow and
// returns a jsPDF document ready to save. The layout is a simple cover page
// followed by grouped sections; colour palettes are drawn as filled rects.
//
// jsPDF is dynamically imported so the ~150KB library isn't shipped until the
// user actually clicks Download on the completion screen.

const PAGE = { w: 210, h: 297 }; // A4 mm
const M = { top: 22, side: 18, bottom: 22 };
const CONTENT_W = PAGE.w - M.side * 2;

const BRAND_ORANGE = [255, 106, 31];
const INK = [17, 17, 17];
const MUTED = [110, 110, 110];
const RULE = [220, 220, 220];

// Pulls hex codes (#RGB or #RRGGBB) out of free-form text so we can render
// them as swatches on the Colour System page.
function extractHexCodes(text) {
  if (!text || typeof text !== "string") return [];
  const matches = text.match(/#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g) || [];
  // De-duplicate while preserving order.
  const seen = new Set();
  const out = [];
  for (const m of matches) {
    const norm = m.toUpperCase();
    if (seen.has(norm)) continue;
    seen.add(norm);
    out.push(norm);
    if (out.length >= 6) break;
  }
  return out;
}

function hexToRgb(hex) {
  if (!hex || typeof hex !== "string") return [0, 0, 0];
  const h = hex.replace("#", "").trim();
  if (h.length === 3) {
    const r = parseInt(h[0] + h[0], 16);
    const g = parseInt(h[1] + h[1], 16);
    const b = parseInt(h[2] + h[2], 16);
    return [r, g, b];
  }
  if (h.length === 6) {
    return [
      parseInt(h.slice(0, 2), 16),
      parseInt(h.slice(2, 4), 16),
      parseInt(h.slice(4, 6), 16),
    ];
  }
  return [0, 0, 0];
}

function toText(v) {
  if (v == null || v === "") return "";
  if (Array.isArray(v)) return v.map((x) => (typeof x === "object" ? x.title || x.name || "" : x)).join(", ");
  if (typeof v === "object") return v.title || v.name || "";
  return String(v);
}

class Cursor {
  constructor(doc) {
    this.doc = doc;
    this.y = M.top;
    this.pageNumber = 1;
  }
  space(mm) { this.y += mm; this.ensure(0); }
  ensure(need) {
    if (this.y + need > PAGE.h - M.bottom) this.newPage();
  }
  newPage() {
    this.doc.addPage();
    this.pageNumber += 1;
    this.y = M.top;
    drawFooter(this.doc, this.pageNumber);
  }
}

function drawFooter(doc, n) {
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...MUTED);
  doc.text("Nanolix Digital · Brand Guide", M.side, PAGE.h - 10);
  doc.text(String(n), PAGE.w - M.side, PAGE.h - 10, { align: "right" });
}

function drawEyebrow(doc, cur, text) {
  cur.ensure(14);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...BRAND_ORANGE);
  doc.text(String(text).toUpperCase(), M.side, cur.y);
  cur.y += 6;
}

function drawSectionTitle(doc, cur, text) {
  cur.ensure(22);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(...INK);
  doc.text(text, M.side, cur.y + 6);
  cur.y += 10;
  doc.setDrawColor(...BRAND_ORANGE);
  doc.setLineWidth(0.8);
  doc.line(M.side, cur.y, M.side + 18, cur.y);
  cur.y += 8;
}

function drawKeyValue(doc, cur, label, value) {
  const text = toText(value);
  if (!text) return;
  const labelH = 4;
  const valueLines = doc.splitTextToSize(text, CONTENT_W);
  const valueH = valueLines.length * 5;
  const totalH = labelH + valueH + 4;
  cur.ensure(totalH);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...MUTED);
  doc.text(String(label).toUpperCase(), M.side, cur.y);
  cur.y += labelH;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  doc.text(valueLines, M.side, cur.y + 4);
  cur.y += valueH + 5;
}

function drawParagraph(doc, cur, text, opts = {}) {
  const size = opts.size || 11;
  const color = opts.color || INK;
  const font = opts.font || "normal";
  if (!text) return;
  const lines = doc.splitTextToSize(String(text), CONTENT_W);
  const h = lines.length * (size * 0.42);
  cur.ensure(h + 2);
  doc.setFont("helvetica", font);
  doc.setFontSize(size);
  doc.setTextColor(...color);
  doc.text(lines, M.side, cur.y);
  cur.y += h + 3;
}

function drawRule(doc, cur) {
  cur.ensure(6);
  doc.setDrawColor(...RULE);
  doc.setLineWidth(0.2);
  doc.line(M.side, cur.y, M.side + CONTENT_W, cur.y);
  cur.y += 6;
}

function drawPalette(doc, cur, palette) {
  if (!palette || !Array.isArray(palette.colors) || !palette.colors.length) return;
  const swatchH = 22;
  const gap = 3;
  const perRow = palette.colors.length;
  const swatchW = (CONTENT_W - gap * (perRow - 1)) / perRow;

  cur.ensure(swatchH + 14);

  let x = M.side;
  for (const hex of palette.colors) {
    const [r, g, b] = hexToRgb(hex);
    doc.setFillColor(r, g, b);
    doc.setDrawColor(...RULE);
    doc.setLineWidth(0.2);
    doc.roundedRect(x, cur.y, swatchW, swatchH, 1.5, 1.5, "FD");

    // hex label under swatch
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...MUTED);
    doc.text(String(hex).toUpperCase(), x + swatchW / 2, cur.y + swatchH + 4, { align: "center" });
    x += swatchW + gap;
  }
  cur.y += swatchH + 10;
}

function ensureText(v) { const t = toText(v); return t ? t : "—"; }

export async function generateBrandGuidePdf(answers) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });

  // ---------- Cover ----------
  // Background stripe
  doc.setFillColor(15, 15, 18);
  doc.rect(0, 0, PAGE.w, 90, "F");
  doc.setFillColor(...BRAND_ORANGE);
  doc.rect(0, 88, PAGE.w, 2, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(255, 106, 31);
  doc.text("NANOLIX DIGITAL · BRAND GUIDE", M.side, 26);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(28);
  doc.setTextColor(255, 255, 255);
  const businessName = answers?.businessName || "Your Brand";
  const nameLines = doc.splitTextToSize(businessName, CONTENT_W);
  doc.text(nameLines, M.side, 48);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(200, 200, 200);
  const tag = ensureText(answers?.category) + (answers?.subCategory ? " · " + ensureText(answers?.subCategory) : "");
  doc.text(tag, M.side, 78);

  // Below cover — meta block
  const cur = new Cursor(doc);
  cur.y = 108;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...MUTED);
  doc.text(
    `Prepared for ${answers?.fullName || "—"}  ·  ${new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}`,
    M.side,
    cur.y
  );
  cur.y += 10;

  drawRule(doc, cur);

  // ---------- Section 1: Client Basics ----------
  drawEyebrow(doc, cur, "Section 01");
  drawSectionTitle(doc, cur, "Client & Business");
  drawKeyValue(doc, cur, "Contact", answers?.fullName);
  drawKeyValue(doc, cur, "Business Name", answers?.businessName);
  drawKeyValue(doc, cur, "Email", answers?.email);
  drawKeyValue(doc, cur, "Phone", answers?.phone);
  if (answers?.website) drawKeyValue(doc, cur, "Website", answers?.website);
  if (answers?.location) drawKeyValue(doc, cur, "Location", answers?.location);
  drawKeyValue(doc, cur, "Category", answers?.category);
  drawKeyValue(doc, cur, "Sub-Category", answers?.subCategory);
  drawKeyValue(doc, cur, "Years Established", answers?.yearsEstablished);

  // ---------- Section 2: Brand Foundation ----------
  cur.space(4);
  drawEyebrow(doc, cur, "Section 02");
  drawSectionTitle(doc, cur, "Brand Foundation");
  drawKeyValue(doc, cur, "What the business does", answers?.businessDescription);
  if (answers?.uniqueValue) drawKeyValue(doc, cur, "What makes it different", answers?.uniqueValue);
  drawKeyValue(doc, cur, "Target Audience", answers?.targetAudience);
  drawKeyValue(doc, cur, "Brand Goals", answers?.brandGoals);
  if (answers?.competitors) drawKeyValue(doc, cur, "Competitors / Admired Brands", answers?.competitors);

  // ---------- Section 3: Scope of Work ----------
  cur.space(4);
  drawEyebrow(doc, cur, "Section 03");
  drawSectionTitle(doc, cur, "Scope of Work");
  drawKeyValue(doc, cur, "Services Required", answers?.servicesRequired);
  drawKeyValue(doc, cur, "Project Timeline", answers?.timeline);
  if (answers?.budget) drawKeyValue(doc, cur, "Budget", answers?.budget);

  // ---------- Section 4: Brand Personality ----------
  cur.space(4);
  drawEyebrow(doc, cur, "Section 04");
  drawSectionTitle(doc, cur, "Brand Personality");
  drawKeyValue(doc, cur, "Traits", answers?.personalityTraits);
  drawKeyValue(doc, cur, "Voice", answers?.brandVoice);

  // ---------- Section 5: Colour System ----------
  cur.space(4);
  drawEyebrow(doc, cur, "Section 05");
  drawSectionTitle(doc, cur, "Colour System");
  const palette = answers?.palette;
  if (palette?.name) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(...INK);
    cur.ensure(6);
    doc.text(palette.name, M.side, cur.y);
    cur.y += 6;
    if (palette.desc) drawParagraph(doc, cur, palette.desc, { size: 10, color: MUTED });

    // If Custom/Other, prefer hex codes extracted from the user's notes;
    // otherwise use the preset palette's colours.
    const isCustom = palette.id === "custom" || palette.id === "other";
    const extractedHex = isCustom ? extractHexCodes(answers?.paletteCustomInput) : [];
    const swatchColors = extractedHex.length ? extractedHex : palette.colors;
    drawPalette(doc, cur, { ...palette, colors: swatchColors });
  }
  if (answers?.paletteCustomInput) drawKeyValue(doc, cur, "Custom Palette Notes", answers?.paletteCustomInput);
  if (answers?.colorNotes) drawKeyValue(doc, cur, "Colour Notes", answers?.colorNotes);

  // ---------- Section 6: Typography ----------
  cur.space(4);
  drawEyebrow(doc, cur, "Section 06");
  drawSectionTitle(doc, cur, "Typography");
  const fp = answers?.fontPair;
  if (fp?.name) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(...INK);
    cur.ensure(6);
    doc.text(fp.name, M.side, cur.y);
    cur.y += 6;
    const pair = [fp.headline, fp.body].filter(Boolean).join(" · ");
    if (pair) drawParagraph(doc, cur, pair, { size: 10, color: MUTED });
    if (fp.sample) drawParagraph(doc, cur, `"${fp.sample}"`, { size: 11, font: "italic" });
  }
  if (answers?.fontCustomInput) drawKeyValue(doc, cur, "Custom Typography Notes", answers?.fontCustomInput);

  // ---------- Section 7: Visual Style ----------
  cur.space(4);
  drawEyebrow(doc, cur, "Section 07");
  drawSectionTitle(doc, cur, "Visual Style");
  drawKeyValue(doc, cur, "Style", answers?.visualStyle);
  if (answers?.visualNotes) drawKeyValue(doc, cur, "Notes", answers?.visualNotes);

  // ---------- Section 8: Logo & Assets ----------
  cur.space(4);
  drawEyebrow(doc, cur, "Section 08");
  drawSectionTitle(doc, cur, "Logo & Assets");
  drawKeyValue(doc, cur, "Logo Direction", answers?.logoDirection);
  if (answers?.logoUpload?.name) drawKeyValue(doc, cur, "Uploaded Logo", answers?.logoUpload?.name);
  if (answers?.existingAssets) drawKeyValue(doc, cur, "Existing Assets", answers?.existingAssets);
  if (answers?.additionalNotes) drawKeyValue(doc, cur, "Additional Notes", answers?.additionalNotes);

  // Footer on cover page too
  drawFooter(doc, 1);
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 2; i <= pageCount; i++) {
    doc.setPage(i);
    drawFooter(doc, i);
  }

  return doc;
}

export async function downloadBrandGuidePdf(answers) {
  const doc = await generateBrandGuidePdf(answers);
  const safeName = (answers?.businessName || "brand-guide")
    .replace(/[^a-z0-9\- ]/gi, "")
    .trim()
    .replace(/\s+/g, "-")
    .toLowerCase() || "brand-guide";
  doc.save(`${safeName}-brand-guide.pdf`);
}

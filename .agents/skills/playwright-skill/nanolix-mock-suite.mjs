// Spins up a mock Apps Script webhook + a dedicated Next dev server pointing
// at that mock, then runs the Playwright suite against it. Tears everything
// down on exit. Prints a clear PASS/FAIL summary.

import http from "node:http";
import { spawn } from "node:child_process";
import path from "node:path";
import fs from "node:fs";
import { chromium } from "playwright";

const REPO = "C:/Users/General/Documents/GitHub/brand onboarding";
const APP_PORT = 3005;
const MOCK_PORT = 5555;
const TARGET_URL = `http://localhost:${APP_PORT}`;
const artifactDir = "C:/Users/General/AppData/Local/Temp";
const downloadDir = path.join(artifactDir, "nanolix-downloads");
fs.mkdirSync(downloadDir, { recursive: true });

const captures = [];

// -------- 1. Mock Apps Script webhook --------
const mock = http.createServer((req, res) => {
  if (req.method !== "POST") { res.statusCode = 405; res.end(); return; }
  let chunks = [];
  req.on("data", (c) => chunks.push(c));
  req.on("end", () => {
    try {
      const body = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
      captures.push({ at: Date.now(), body });
      const tab = body.niche || "General";
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ ok: true, tab }));
    } catch (err) {
      res.statusCode = 500;
      res.end(JSON.stringify({ error: String(err) }));
    }
  });
});
await new Promise((r) => mock.listen(MOCK_PORT, r));
console.log(`[mock] listening on http://localhost:${MOCK_PORT}/mock`);

// -------- 2. Spawn dedicated Next dev server on a separate port --------
const appEnv = {
  ...process.env,
  PORT: String(APP_PORT),
  GOOGLESHEET_WEBAPP_URL: `http://localhost:${MOCK_PORT}/mock`,
  GOOGLESHEET_SECRET: "",
};
const nextBin = path.join(REPO, "node_modules", "next", "dist", "bin", "next");
const app = spawn(process.execPath, [nextBin, "dev", "-p", String(APP_PORT)], {
  cwd: REPO, env: appEnv, stdio: ["ignore", "pipe", "pipe"],
});
let appReady = false;
app.stdout.on("data", (d) => {
  const s = d.toString();
  process.stdout.write(`[app] ${s}`);
  if (!appReady && /ready|Local:.*3005/.test(s)) appReady = true;
});
app.stderr.on("data", (d) => process.stderr.write(`[app-err] ${d}`));
// Wait for readiness by polling the root
const readyStart = Date.now();
while (!appReady && Date.now() - readyStart < 45000) {
  await new Promise((r) => setTimeout(r, 500));
  try {
    const res = await fetch(TARGET_URL);
    if (res.ok) { appReady = true; break; }
  } catch {}
}
if (!appReady) { console.error("App did not become ready"); process.exit(1); }
console.log(`[app] ready on ${TARGET_URL}`);

// -------- 3. Playwright tests --------
const results = [];
const pass = (name) => { results.push({ status: "PASS", name }); console.log("✓", name); };
const fail = (name, err) => { results.push({ status: "FAIL", name, err: err?.message || String(err) }); console.log("✗", name, "—", err?.message || err); };
async function shot(page, name) {
  const p = path.join(artifactDir, `nanolix-mock-${name}.png`);
  await page.screenshot({ path: p, fullPage: true });
  console.log("  screenshot:", p);
  return p;
}
async function clickTileByName(page, name) {
  const label = page.locator('button[role="radio"] span.text-foreground.font-medium', { hasText: new RegExp(`^${name}$`) });
  await label.first().locator("xpath=ancestor::button[1]").click();
}

const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
  let submitResponse = null;
  context.on("response", async (res) => {
    if (res.url().includes("/api/onboarding/submit")) {
      try { submitResponse = { status: res.status(), body: await res.json() }; } catch {}
    }
  });

  const page = await context.newPage();
  page.on("pageerror", (e) => console.log("  [pageerror]", e.message));

  // ----- End-to-end fill + submit -----
  await page.goto(`${TARGET_URL}/onboarding`);
  await page.evaluate(() => localStorage.clear());
  await page.reload();

  const stamp = new Date().toISOString().replace(/[:.]/g, "-");

  await page.getByRole("heading", { name: /let's start with the basics/i }).waitFor();
  await page.locator("input#fullName").fill("Sheets Live-Test");
  await page.locator("input#businessName").fill("Sheets Test Studio");
  await page.locator("input#email").fill(`sheets+${stamp}@example.test`);
  await page.locator("input#phone").fill("+1 555 010 0177");
  await page.locator("input#website").fill("https://sheets.example");
  await page.locator("input#location").fill("Berlin, Germany");
  await page.getByTestId("continue-btn").click();
  pass("Filled Basics");

  await page.getByRole("heading", { name: /which best describes/i }).waitFor();
  await page.getByRole("radio", { name: /E-Commerce/i }).click();
  await page.getByTestId("continue-btn").click();

  await page.getByRole("heading", { name: /narrow it down/i }).waitFor();
  await page.getByRole("radio", { name: /^Beauty & Skincare$/i }).click();
  await page.getByTestId("continue-btn").click();
  pass("Category + sub-category selected");

  await page.getByRole("heading", { name: /about /i }).waitFor();
  await page.locator("textarea#businessDescription").fill("DTC beauty brand — clean formulas.");
  await page.locator("textarea#uniqueValue").fill("Dermatologist-formulated; refillable packaging.");
  await page.getByRole("radio", { name: /Under 1 year/i }).click();
  await page.getByTestId("continue-btn").click();

  await page.getByRole("heading", { name: /audience & brand goals/i }).waitFor();
  await page.locator("textarea#targetAudience").fill("Women 25-45, urban, sensitive skin.");
  await page.getByRole("checkbox", { name: /Launch a new brand/i }).click();
  await page.getByRole("checkbox", { name: /Support a product launch/i }).click();
  await page.locator("textarea#competitors").fill("Glossier, Drunk Elephant, Rhode.");
  await page.getByTestId("continue-btn").click();

  await page.getByRole("heading", { name: /what do you need from nanolix digital/i }).waitFor();
  await page.getByRole("checkbox", { name: /Full Brand Identity/i }).click();
  await page.getByRole("checkbox", { name: /E-Commerce Store/i }).click();
  await page.getByRole("checkbox", { name: /Packaging Design/i }).click();
  await page.getByRole("radio", { name: /1–2 months/i }).click();
  await page.getByRole("radio", { name: /\$7k – \$15k/i }).click();
  await page.getByTestId("continue-btn").click();

  await page.getByRole("heading", { name: /brand personality/i }).waitFor();
  for (const t of ["Modern", "Warm", "Premium", "Elegant"]) {
    await page.getByRole("checkbox", { name: new RegExp(`^${t}$`, "i") }).click();
  }
  await page.getByRole("radio", { name: /^Friendly/i }).click();
  await page.getByTestId("continue-btn").click();

  await page.getByRole("heading", { name: /colour preferences/i }).waitFor();
  await clickTileByName(page, "Custom");
  await page.locator("textarea#paletteCustomInput").fill("Blush pink #F7C6C7, sand #EED9C4, sage green #94A187, deep aubergine #362231.");
  await page.locator("textarea#colorNotes").fill("No pure white.");
  await page.getByTestId("continue-btn").click();

  await page.getByRole("heading", { name: /typography direction/i }).waitFor();
  await clickTileByName(page, "Other");
  await page.locator("textarea#fontCustomInput").fill("Editorial serif for headings, geometric sans for body.");
  await page.getByTestId("continue-btn").click();

  await page.getByRole("heading", { name: /visual style/i }).waitFor();
  await page.getByRole("radio", { name: /^Photography-Forward/i }).click();
  await page.locator("textarea#visualNotes").fill("Editorial product photography.");
  await page.getByTestId("continue-btn").click();

  await page.getByRole("heading", { name: /logo & existing assets/i }).waitFor();
  await page.getByRole("radio", { name: /^Wordmark/i }).click();
  await page.locator("textarea#existingAssets").fill("Existing color story in Drive: https://drive.example/beauty");
  await page.locator("textarea#additionalNotes").fill("Launch date locked for early Q4.");
  await page.getByTestId("continue-btn").click();

  await page.getByRole("heading", { name: /^review your brief/i }).waitFor();
  await shot(page, "review");
  pass("Reached Review step");

  await page.getByTestId("submit-btn").click();
  await page.getByRole("heading", { name: /onboarding complete/i }).waitFor({ timeout: 15000 });
  pass("SubmittedView rendered");

  if (!submitResponse) throw new Error("No submit response captured");
  if (submitResponse.status !== 200 || !submitResponse.body?.ok) throw new Error(`Submit not ok: ${JSON.stringify(submitResponse.body)}`);
  if (!submitResponse.body?.sheet?.ok) throw new Error(`sheet.ok=false: ${JSON.stringify(submitResponse.body?.sheet)}`);
  if (submitResponse.body.sheet.tab !== "E-Commerce") throw new Error(`Wrong tab: ${submitResponse.body.sheet.tab}`);
  pass(`API ok, tab="${submitResponse.body.sheet.tab}"`);

  if (captures.length !== 1) throw new Error(`Expected 1 mock capture, got ${captures.length}`);
  const cap = captures[0].body;
  if (cap.niche !== "E-Commerce") throw new Error(`Mock captured wrong niche: ${cap.niche}`);
  if (!Array.isArray(cap.columns) || !Array.isArray(cap.values)) throw new Error("columns/values missing");
  if (cap.columns.length !== cap.values.length) throw new Error("columns/values length mismatch");
  const rec = cap.record || {};
  const expect = {
    "Full Name": "Sheets Live-Test",
    "Business Name": "Sheets Test Studio",
    "Category": "E-Commerce",
    "Sub-Category": "Beauty & Skincare",
    "Business Description": "DTC beauty brand — clean formulas.",
    "Unique Value": "Dermatologist-formulated; refillable packaging.",
    "Years Established": "Under 1 year",
    "Target Audience": "Women 25-45, urban, sensitive skin.",
    "Brand Goals": "Launch a new brand, Support a product launch",
    "Competitors / Admired Brands": "Glossier, Drunk Elephant, Rhode.",
    "Services Required": "Full Brand Identity, E-Commerce Store, Packaging Design",
    "Project Timeline": "1–2 months",
    "Project Budget": "$7k – $15k",
    "Personality Traits": "Modern, Warm, Premium, Elegant",
    "Brand Voice": "Friendly",
    "Colour Palette": "Custom",
    "Custom Colour Palette": /Blush pink/,
    "Colour Notes": "No pure white.",
    "Typography": "Other",
    "Custom Typography": /Editorial serif/,
    "Visual Style": "Photography-Forward",
    "Visual Style Notes": "Editorial product photography.",
    "Logo Direction": "Wordmark",
    "Existing Brand Assets": /drive\.example/,
    "Additional Notes": /Launch date/,
  };
  const bad = [];
  for (const [k, v] of Object.entries(expect)) {
    const got = rec[k];
    const ok = v instanceof RegExp ? v.test(String(got || "")) : got === v;
    if (!ok) bad.push(`${k}: expected "${v}" got "${got}"`);
  }
  if (bad.length) throw new Error("Record mismatches:\n  - " + bad.join("\n  - "));
  pass(`Webhook received complete payload (${cap.columns.length} columns, all critical values correct)`);

  // ----- PDF -----
  const dl = page.getByTestId("download-pdf-btn");
  await dl.waitFor({ timeout: 2000 });
  const [download] = await Promise.all([
    page.waitForEvent("download", { timeout: 15000 }),
    dl.click(),
  ]);
  const suggested = download.suggestedFilename();
  const savedPath = path.join(downloadDir, `mock-${suggested}`);
  await download.saveAs(savedPath);
  const stat = fs.statSync(savedPath);
  const buf = fs.readFileSync(savedPath);
  const header = buf.slice(0, 5).toString();
  if (header !== "%PDF-") throw new Error(`Not a PDF: ${header}`);
  const text = buf.toString("latin1");
  for (const s of ["Nanolix Digital", "Sheets Test Studio", "E-Commerce", "Beauty & Skincare", "Custom", "Photography-Forward", "Wordmark"]) {
    if (!text.includes(s)) throw new Error(`PDF missing "${s}"`);
  }
  pass(`Brand Guide PDF downloaded (${stat.size} bytes)`);

  // ----- Second submission does not overwrite -----
  const page2 = await context.newPage();
  await page2.goto(`${TARGET_URL}/onboarding`);
  await page2.evaluate(() => localStorage.clear());
  await page2.reload();
  await page2.getByRole("heading", { name: /let's start with the basics/i }).waitFor();
  await page2.locator("input#fullName").fill("Second Submitter");
  await page2.locator("input#businessName").fill("Second Studio");
  await page2.locator("input#email").fill(`second+${stamp}@example.test`);
  await page2.locator("input#phone").fill("+1 555 010 0178");
  await page2.getByTestId("continue-btn").click();
  await page2.getByRole("radio", { name: /Personal Brand/i }).click();
  await page2.getByTestId("continue-btn").click();
  await page2.getByRole("radio", { name: /^Coach \/ Mentor$/i }).click();
  await page2.getByTestId("continue-btn").click();
  await page2.locator("textarea#businessDescription").fill("Life coaching for founders.");
  await page2.getByRole("radio", { name: /Not launched yet/i }).click();
  await page2.getByTestId("continue-btn").click();
  await page2.locator("textarea#targetAudience").fill("Solo founders and CEOs.");
  await page2.getByRole("checkbox", { name: /Launch a new brand/i }).click();
  await page2.getByTestId("continue-btn").click();
  await page2.getByRole("checkbox", { name: /Logo Design/i }).click();
  await page2.getByRole("radio", { name: /Flexible/i }).click();
  await page2.getByTestId("continue-btn").click();
  for (const t of ["Modern", "Trustworthy", "Warm"]) {
    await page2.getByRole("checkbox", { name: new RegExp(`^${t}$`, "i") }).click();
  }
  await page2.getByRole("radio", { name: /^Professional/i }).click();
  await page2.getByTestId("continue-btn").click();
  await clickTileByName(page2, "Midnight Signal");
  await page2.getByTestId("continue-btn").click();
  await clickTileByName(page2, "Modern Sans");
  await page2.getByTestId("continue-btn").click();
  await page2.getByRole("radio", { name: /^Minimal Editorial/i }).click();
  await page2.getByTestId("continue-btn").click();
  await page2.getByRole("radio", { name: /^Monogram/i }).click();
  await page2.getByTestId("continue-btn").click();
  await page2.getByTestId("submit-btn").click();
  await page2.getByRole("heading", { name: /onboarding complete/i }).waitFor({ timeout: 15000 });
  if (captures.length !== 2) throw new Error(`Expected 2 captures, got ${captures.length}`);
  if (captures[1].body.niche !== "Personal Brand") throw new Error(`Second niche wrong: ${captures[1].body.niche}`);
  if (captures[1].body.record["Full Name"] !== "Second Submitter") throw new Error(`Second full name wrong: ${captures[1].body.record["Full Name"]}`);
  // Prove first submission's data is not clobbered — the mock still has it
  if (captures[0].body.record["Full Name"] !== "Sheets Live-Test") throw new Error("First submission was mutated");
  await page2.close();
  pass("Second submission preserved (different tab, distinct data, first record intact in mock)");

  // ----- Responsive -----
  for (const [name, size] of [
    ["tablet", { width: 768, height: 1024 }],
    ["mobile", { width: 375, height: 812 }],
  ]) {
    const ctx = await browser.newContext({ viewport: size });
    const p = await ctx.newPage();
    await p.goto(`${TARGET_URL}/onboarding`);
    await p.evaluate(() => localStorage.clear());
    await p.reload();
    await p.getByRole("heading", { name: /let's start with the basics/i }).waitFor();
    await shot(p, `basics-${name}`);
    await ctx.close();
    pass(`Responsive ${name} (${size.width}x${size.height})`);
  }

} catch (err) {
  fail("End-to-end", err);
} finally {
  await browser.close();
  app.kill();
  mock.close();
}

const failed = results.filter((r) => r.status === "FAIL");
console.log("\n=== SUMMARY ===");
for (const r of results) console.log(`${r.status}: ${r.name}${r.err ? " — " + r.err : ""}`);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length === 0 ? 0 : 1);

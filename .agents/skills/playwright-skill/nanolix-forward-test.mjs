// Direct-mode test: import forwardToSheet, aim it at a local mock server,
// verify it POSTs the exact shape the Apps Script expects and parses the
// response cleanly. This proves the server → webhook plumbing without
// needing a running Next server.

import http from "node:http";
import { pathToFileURL } from "node:url";
import { readFileSync } from "node:fs";

const REPO = "C:/Users/General/Documents/GitHub/brand onboarding";
const MOCK_PORT = 5555;

// 1) Boot mock
const captures = [];
const mock = http.createServer((req, res) => {
  if (req.method !== "POST") { res.statusCode = 405; res.end(); return; }
  let chunks = [];
  req.on("data", (c) => chunks.push(c));
  req.on("end", () => {
    try {
      const body = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
      captures.push(body);
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ ok: true, tab: body.niche || "General" }));
    } catch (err) {
      res.statusCode = 500; res.end(JSON.stringify({ error: String(err) }));
    }
  });
});
await new Promise((r) => mock.listen(MOCK_PORT, r));

// 2) Point env at mock and load forwarder
process.env.GOOGLESHEET_WEBAPP_URL = `http://localhost:${MOCK_PORT}/mock`;
process.env.GOOGLESHEET_SECRET = "";
const modUrl = pathToFileURL(`${REPO}/src/lib/onboarding/googleSheets.mjs`).href;
const { forwardToSheet, sheetsConfigured } = await import(modUrl);

// 3) Load a realistic answers payload
const smoke = JSON.parse(readFileSync(`${REPO}/scripts/smoke-payload.json`, "utf8"));

const results = [];
const pass = (n) => (results.push({ status: "PASS", name: n }), console.log("✓", n));
const fail = (n, e) => (results.push({ status: "FAIL", name: n, err: e?.message || String(e) }), console.log("✗", n, "—", e?.message || e));

try {
  if (!sheetsConfigured()) throw new Error("sheetsConfigured() returned false unexpectedly");
  pass("sheetsConfigured() sees GOOGLESHEET_WEBAPP_URL");

  const result = await forwardToSheet(smoke.answers, { submittedAt: "2026-08-27T15:40:00.000Z" });
  if (!result.ok) throw new Error(`forwardToSheet failed: ${JSON.stringify(result)}`);
  if (result.tab !== "Services / Agency") throw new Error(`Unexpected tab: ${result.tab}`);
  pass(`forwardToSheet returned ok, tab="${result.tab}"`);

  if (captures.length !== 1) throw new Error(`Expected 1 capture, got ${captures.length}`);
  const cap = captures[0];
  const need = ["secret", "submittedAt", "niche", "columns", "values", "record"];
  for (const k of need) if (!(k in cap)) throw new Error(`Payload missing "${k}"`);
  pass("Payload has all required top-level keys per guide");

  if (cap.niche !== "Services / Agency") throw new Error(`Wrong niche: ${cap.niche}`);
  if (cap.submittedAt !== "2026-08-27T15:40:00.000Z") throw new Error(`Wrong submittedAt: ${cap.submittedAt}`);
  if (!Array.isArray(cap.columns) || !Array.isArray(cap.values)) throw new Error("columns/values not arrays");
  if (cap.columns.length !== cap.values.length) throw new Error("columns/values length mismatch");
  pass(`columns.length === values.length (${cap.columns.length})`);

  // Spot-check a handful of columns to prove field-name accuracy
  const rec = cap.record || {};
  const expect = {
    "Full Name": "Ada Lovelace Smoke",
    "Business Name": "Ada Studio Smoke",
    "Category": "Services / Agency",
    "Sub-Category": "Design / Creative Studio",
    "Years Established": "1–3 years",
    "Brand Goals": "Rebrand / refresh existing, Raise perceived quality",
    "Services Required": "Full Brand Identity, Brand Guidelines, Website Design",
    "Personality Traits": "Modern, Premium, Trustworthy",
    "Colour Palette": "Custom",
    "Typography": "Other",
    "Visual Style": "Minimal Editorial",
    "Logo Direction": "Icon + Wordmark",
  };
  const wrong = [];
  for (const [k, v] of Object.entries(expect)) {
    if (rec[k] !== v) wrong.push(`${k}: "${rec[k]}" ≠ "${v}"`);
  }
  if (wrong.length) throw new Error("Record mismatches:\n  - " + wrong.join("\n  - "));
  pass("All 12 spot-checked fields flow correctly into the record");

  if (cap.columns.includes("GHL Contact ID")) throw new Error("GHL column still in payload — should be removed");
  pass("No GHL leakage in payload (GHL Contact ID column absent)");

  // Second submission → different niche, different tab, both captured (no clobbering)
  const secondAnswers = { ...smoke.answers, category: { id: "personal", title: "Personal Brand" }, fullName: "Different Person" };
  const result2 = await forwardToSheet(secondAnswers, { submittedAt: "2026-08-27T15:41:00.000Z" });
  if (!result2.ok) throw new Error(`Second forwardToSheet failed`);
  if (result2.tab !== "Personal Brand") throw new Error(`Second tab wrong: ${result2.tab}`);
  if (captures.length !== 2) throw new Error(`Expected 2 captures, got ${captures.length}`);
  if (captures[0].record["Full Name"] !== "Ada Lovelace Smoke") throw new Error("First capture mutated");
  if (captures[1].record["Full Name"] !== "Different Person") throw new Error("Second capture wrong name");
  pass("Second submission routes to different tab; first submission preserved");

} catch (err) {
  fail("forwardToSheet integration", err);
} finally {
  mock.close();
}

const failed = results.filter((r) => r.status === "FAIL");
console.log("\n=== SUMMARY ===");
for (const r of results) console.log(`${r.status}: ${r.name}${r.err ? " — " + r.err : ""}`);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length === 0 ? 0 : 1);

// Idempotent provisioning script.
//
// Ensures every custom field declared in src/lib/onboarding/ghlFields.mjs
// exists in the configured GHL location. Skips fields that already exist
// (matched by name, case-insensitive). Prints a mapping report at the end.
//
// Usage:  node scripts/ghl-setup-custom-fields.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// -- 1. Load .env.local into process.env -----------------------------------
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.join(__dirname, "..", ".env.local");
if (fs.existsSync(envPath)) {
  const raw = fs.readFileSync(envPath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!m) continue;
    let value = m[2];
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!(m[1] in process.env)) process.env[m[1]] = value;
  }
}

// -- 2. Import shared spec + GHL helpers as file URLs -----------------------
const specModule = await import(pathToFileURL(path.join(__dirname, "..", "src", "lib", "onboarding", "ghlFields.mjs")).href);
const ghlModule  = await import(pathToFileURL(path.join(__dirname, "..", "src", "lib", "ghl.mjs")).href);
const { CUSTOM_FIELDS, STANDARD_FIELDS } = specModule;
const { listCustomFields, createCustomField } = ghlModule;

// -- 3. Provision ----------------------------------------------------------
const norm = (s) => String(s || "").trim().toLowerCase();

async function main() {
  console.log("Loading existing custom fields…");
  const existing = await listCustomFields();
  const existingByName = new Map(existing.map((f) => [norm(f.name), f]));
  console.log(`Found ${existing.length} existing contact custom fields.`);

  const report = [];
  for (const spec of CUSTOM_FIELDS) {
    const found = existingByName.get(norm(spec.name));
    if (found) {
      report.push({ status: "exists", form: spec.formId, ghl: spec.name, id: found.id, dataType: found.dataType });
      continue;
    }
    process.stdout.write(`Creating "${spec.name}" (${spec.dataType})… `);
    try {
      const created = await createCustomField(spec);
      const newField = created?.customField || created?.data || created;
      const id = newField?.id || newField?._id;
      console.log("ok", id || "");
      report.push({ status: "created", form: spec.formId, ghl: spec.name, id, dataType: spec.dataType });
    } catch (err) {
      console.log("FAIL");
      console.error("  ->", err.status, JSON.stringify(err.body));
      report.push({ status: "error", form: spec.formId, ghl: spec.name, error: err.message, body: err.body });
    }
  }

  console.log("\n----- Mapping report -----");
  console.log("STANDARD (native contact fields):");
  for (const s of STANDARD_FIELDS) console.log(`  ${s.formId.padEnd(16)} -> contact.${s.standard}`);
  console.log("\nCUSTOM:");
  for (const r of report) {
    const badge = r.status === "created" ? "[NEW]" : r.status === "exists" ? "[ok] " : "[ERR]";
    console.log(`  ${badge} ${r.form.padEnd(16)} -> "${r.ghl}"  (${r.dataType || "?"})  id=${r.id || "-"}`);
  }
  const errors = report.filter((r) => r.status === "error");
  if (errors.length) {
    console.log(`\n${errors.length} error(s). Exiting non-zero.`);
    process.exit(1);
  }
}

main().catch((e) => { console.error(e); process.exit(1); });

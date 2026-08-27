import { listCustomFields, upsertContact, postInboundWebhook } from "@/lib/ghl.mjs";
import { CUSTOM_FIELDS, splitName } from "@/lib/onboarding/ghlFields.mjs";

export const runtime = "nodejs";

// Cache the name->id map for the process lifetime. Custom fields don't
// change often; a stale entry just means we re-fetch on next boot.
let fieldIdCache = null;
async function getFieldIdMap() {
  if (fieldIdCache) return fieldIdCache;
  const list = await listCustomFields();
  const norm = (s) => String(s || "").trim().toLowerCase();
  fieldIdCache = new Map(list.map((f) => [norm(f.name), f.id]));
  return fieldIdCache;
}

function buildCustomFieldPayload(answers, idMap) {
  const out = [];
  const missing = [];
  for (const spec of CUSTOM_FIELDS) {
    const value = spec.extract(answers);
    const empty = value == null || value === "" || (Array.isArray(value) && value.length === 0);
    if (empty) continue;
    const id = idMap.get(spec.name.trim().toLowerCase());
    if (!id) {
      missing.push(spec.name);
      continue;
    }
    out.push({ id, field_value: value });
  }
  return { customFields: out, missing };
}

export async function POST(request) {
  let answers;
  try {
    const body = await request.json();
    answers = body?.answers || {};
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  if (!answers.email || !answers.phone || !answers.fullName) {
    return Response.json(
      { ok: false, error: "missing_required", detail: "fullName, email, phone are required" },
      { status: 400 }
    );
  }

  try {
    const idMap = await getFieldIdMap();
    const { customFields, missing } = buildCustomFieldPayload(answers, idMap);
    if (missing.length) {
      // Force cache refresh in case someone just provisioned fields.
      fieldIdCache = null;
      const refreshed = await getFieldIdMap();
      const retry = buildCustomFieldPayload(answers, refreshed);
      if (retry.missing.length) {
        return Response.json(
          { ok: false, error: "unmapped_fields", missing: retry.missing },
          { status: 500 }
        );
      }
      customFields.splice(0, customFields.length, ...retry.customFields);
    }

    const { firstName, lastName } = splitName(answers.fullName);
    const contactPayload = {
      firstName,
      lastName,
      email: String(answers.email).trim(),
      phone: String(answers.phone).trim(),
      companyName: answers.businessName || undefined,
      website: answers.website || undefined,
      source: "Nanolix Digital Brand Onboarding",
      customFields,
    };

    const upsertRes = await upsertContact(contactPayload);
    const contact = upsertRes?.contact || upsertRes?.data || upsertRes;
    const contactId = contact?.id || contact?._id;

    // Fire-and-log the inbound webhook — never block success on it.
    let webhook = null;
    try {
      webhook = await postInboundWebhook({
        contactId,
        submittedAt: new Date().toISOString(),
        answers,
      });
    } catch (e) {
      webhook = { error: String(e) };
    }

    return Response.json({ ok: true, contactId, upsert: contact, webhook });
  } catch (err) {
    console.error("[/api/onboarding/submit] failed:", err.status, err.body || err.message);
    return Response.json(
      { ok: false, error: "ghl_error", status: err.status || 500, detail: err.body || err.message },
      { status: 502 }
    );
  }
}

// Server-only helpers for GoHighLevel (LeadConnector) API v2.
// Never import from a client component — this file reads secrets from env.

function env() {
  const {
    GHL_PIT,
    GHL_LOCATION_ID,
    GHL_API_BASE = "https://services.leadconnectorhq.com",
    GHL_API_VERSION = "2021-07-28",
  } = process.env;
  if (!GHL_PIT) throw new Error("GHL_PIT missing");
  if (!GHL_LOCATION_ID) throw new Error("GHL_LOCATION_ID missing");
  return { GHL_PIT, GHL_LOCATION_ID, GHL_API_BASE, GHL_API_VERSION };
}

async function ghlFetch(path, init = {}) {
  const { GHL_PIT, GHL_API_BASE, GHL_API_VERSION } = env();
  const url = `${GHL_API_BASE}${path}`;
  const headers = {
    Authorization: `Bearer ${GHL_PIT}`,
    Version: GHL_API_VERSION,
    Accept: "application/json",
    ...(init.headers || {}),
  };
  let body = init.body;
  if (body && !(body instanceof FormData) && typeof body !== "string") {
    headers["Content-Type"] = headers["Content-Type"] || "application/json";
    body = JSON.stringify(body);
  }
  const res = await fetch(url, { ...init, body, headers });
  const text = await res.text();
  let json;
  try { json = text ? JSON.parse(text) : {}; } catch { json = { raw: text }; }
  if (!res.ok) {
    const err = new Error(`GHL ${init.method || "GET"} ${path} -> ${res.status}`);
    err.status = res.status;
    err.body = json;
    throw err;
  }
  return json;
}

export async function listCustomFields() {
  const { GHL_LOCATION_ID } = env();
  const res = await ghlFetch(`/locations/${GHL_LOCATION_ID}/customFields?model=contact`);
  return res.customFields || res.data || [];
}

export async function createCustomField(spec) {
  const { GHL_LOCATION_ID } = env();
  // GHL v2 create body: { name, dataType, model, options }
  // options for choice fields: [{ label, value }]
  const body = {
    name: spec.name,
    dataType: spec.dataType,
    model: "contact",
    position: spec.position ?? 0,
  };
  if (spec.options && Array.isArray(spec.options) && spec.options.length) {
    body.options = spec.options.map((o) => (typeof o === "string" ? o : o.label ?? o.value ?? String(o)));
  }
  return ghlFetch(`/locations/${GHL_LOCATION_ID}/customFields`, {
    method: "POST",
    body,
  });
}

export async function upsertContact(payload) {
  const { GHL_LOCATION_ID } = env();
  return ghlFetch(`/contacts/upsert`, {
    method: "POST",
    body: { ...payload, locationId: GHL_LOCATION_ID },
  });
}

// Uploads a file to the GHL media library. Returns { fileId, url? }.
// The v2 media endpoint response shape varies; we surface whatever URL/id it returns.
export async function uploadMedia(file, filename) {
  const { GHL_LOCATION_ID } = env();
  const fd = new FormData();
  fd.append("file", file, filename);
  fd.append("hosted", "false");
  fd.append("name", filename);
  fd.append("locationId", GHL_LOCATION_ID);
  return ghlFetch(`/medias/upload-file`, { method: "POST", body: fd });
}

export async function postInboundWebhook(payload) {
  const url = process.env.GHL_INBOUND_WEBHOOK_URL;
  if (!url) return { skipped: true };
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const text = await res.text();
  return { status: res.status, body: text };
}

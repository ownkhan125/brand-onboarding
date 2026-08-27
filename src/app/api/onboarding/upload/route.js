export const runtime = "nodejs";

// Logo upload endpoint. Validates the file and returns its metadata so the
// LogoUpload component can persist name/size/type into the onboarding answers.
// The file bytes themselves are not persisted anywhere on the server — the
// filename is captured in the submission (Google Sheets + Brand Guide PDF) so
// the design team can request the actual asset from the client separately.

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED = new Set([
  "image/png", "image/jpeg", "image/svg+xml", "image/webp",
  "application/pdf",
]);

export async function POST(request) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ ok: false, error: "invalid_multipart" }, { status: 400 });
  }
  const file = form.get("file");
  if (!file || typeof file === "string") {
    return Response.json({ ok: false, error: "missing_file" }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return Response.json({ ok: false, error: "file_too_large", max: MAX_BYTES }, { status: 413 });
  }
  if (file.type && !ALLOWED.has(file.type)) {
    return Response.json({ ok: false, error: "unsupported_type", type: file.type }, { status: 415 });
  }

  return Response.json({
    ok: true,
    name: file.name,
    size: file.size,
    type: file.type || "application/octet-stream",
  });
}

import { uploadMedia } from "@/lib/ghl.mjs";

export const runtime = "nodejs";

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

  try {
    const res = await uploadMedia(file, file.name);
    const url = res?.url || res?.fileUrl || res?.link || res?.data?.url;
    const fileId = res?.fileId || res?.id || res?._id || res?.data?.id;
    return Response.json({
      ok: true,
      name: file.name,
      size: file.size,
      type: file.type || "application/octet-stream",
      fileId,
      url,
      raw: res,
    });
  } catch (err) {
    console.error("[/api/onboarding/upload] failed:", err.status, err.body || err.message);
    return Response.json(
      { ok: false, error: "ghl_upload_error", status: err.status || 500, detail: err.body || err.message },
      { status: 502 }
    );
  }
}

import { forwardToSheet, sheetsConfigured } from "@/lib/onboarding/googleSheets.mjs";

export const runtime = "nodejs";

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

  if (!sheetsConfigured()) {
    console.error("[/api/onboarding/submit] GOOGLESHEET_WEBAPP_URL is not set");
    return Response.json(
      {
        ok: false,
        error: "sheets_not_configured",
        detail: "GOOGLESHEET_WEBAPP_URL environment variable is missing",
      },
      { status: 500 }
    );
  }

  const submittedAt = new Date().toISOString();
  const sheet = await forwardToSheet(answers, { submittedAt });

  if (!sheet.ok) {
    console.error("[/api/onboarding/submit] Sheets forwarding failed:", sheet.error, sheet.body || "");
    return Response.json(
      {
        ok: false,
        error: "sheets_error",
        status: sheet.status || 502,
        detail: sheet.error,
        sheet,
      },
      { status: 502 }
    );
  }

  return Response.json({
    ok: true,
    submittedAt,
    sheet,
  });
}

// End-to-end Playwright test for the Political Brand Onboarding form.
// CommonJS so it resolves 'playwright' via the skill's NODE_PATH.

const { chromium } = require("playwright");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const TARGET_URL = process.env.TARGET_URL || "http://localhost:3000/political";
const HEADLESS = process.env.HEADFUL !== "1";
const STORAGE_KEY_PREFIX = "brand-onboarding-political";

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function tinyPngBuffer() {
  return Buffer.from(
    "89504E470D0A1A0A0000000D49484452000000010000000108060000001F15C4890000000D4944415478DA6300FFAF3F00050001010012A4D7A50000000049454E44AE426082",
    "hex"
  );
}

// Matches any radio/checkbox whose text content STARTS with `title`.
// Handles tile buttons that also contain a description, without conflating
// e.g. "Candidate" tile with "First-Time Candidate" pill.
// Click the choice option whose label starts with `title`. If no start-match
// exists (palette / font tiles begin with visual chips or sample glyphs),
// fall back to any choice element that contains the title.
async function clickTextExact(page, title) {
  const scope = page.locator('[role="radio"], [role="checkbox"]');
  const startRx = new RegExp(`^\\s*${escapeRegex(title)}`, "i");
  const startMatch = scope.filter({ hasText: startRx });
  const containsMatch = scope.filter({ hasText: title });

  const target = (await startMatch.count()) > 0 ? startMatch.first() : containsMatch.first();
  await target.waitFor({ state: "visible", timeout: 20_000 });
  await target.scrollIntoViewIfNeeded();
  await target.click();
}

async function clickContinue(page) {
  await page.getByTestId("continue-btn").click();
}

(async () => {
  console.log("Target:", TARGET_URL, "Headless:", HEADLESS);
  const browser = await chromium.launch({ headless: HEADLESS });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.addInitScript((prefix) => {
    try {
      localStorage.removeItem(`${prefix}:answers-v1`);
      localStorage.removeItem(`${prefix}:step-v1`);
    } catch {}
  }, STORAGE_KEY_PREFIX);

  const submitPromise = page.waitForResponse(
    (r) => r.url().includes("/api/onboarding/submit") && r.request().method() === "POST",
    { timeout: 60_000 }
  );
  const uploadPromise = page.waitForResponse(
    (r) => r.url().includes("/api/onboarding/upload") && r.request().method() === "POST",
    { timeout: 60_000 }
  );

  await page.goto(TARGET_URL, { waitUntil: "domcontentloaded" });

  // -------- Step 1: Basics --------
  await clickTextExact(page, "Candidate");
  await page.getByPlaceholder("Jane Doe").fill("Ada Playwright Testworthy");
  const email = `ada.pw+${Date.now()}@example.test`;
  await page.getByPlaceholder("jane@example.com").fill(email);
  await page.getByPlaceholder("+1 555 123 4567").fill("+1 555 010 0199");
  await clickTextExact(page, "US Congress");
  await page.getByRole("radio", { name: "PA", exact: true }).click();
  await page.getByPlaceholder("e.g., CA-12").fill("PA-07");
  await clickTextExact(page, "2026");
  await clickTextExact(page, "Primary Election");
  await clickTextExact(page, "First-Time Candidate");
  await clickTextExact(page, "Republican");
  await clickContinue(page);

  // -------- Step 2: Profile --------
  await clickTextExact(page, "Military");
  await clickTextExact(page, "Attorney");
  await clickTextExact(page, "Border Security");
  await clickTextExact(page, "Tax Reform");
  await clickContinue(page);

  // -------- Step 3: Brand Core --------
  await clickTextExact(page, "Commander");
  await clickContinue(page);

  // -------- Step 4: Sub-Direction --------
  await clickTextExact(page, "The Shield");
  await clickContinue(page);

  // -------- Step 5: Color Palette --------
  await clickTextExact(page, "Midnight Signal");
  await clickContinue(page);

  // -------- Step 6: Font Pair --------
  await clickTextExact(page, "Modern Sans");
  await clickContinue(page);

  // -------- Step 7: Visual Identity --------
  await clickTextExact(page, "Photography-Forward");
  await page.locator("textarea").first().fill("Playwright visual note — end-to-end run.");
  await clickContinue(page);

  // -------- Step 8: Logo --------
  await clickTextExact(page, "Icon + Wordmark");

  const tmpLogo = path.join(os.tmpdir(), `pw-logo-${Date.now()}.png`);
  fs.writeFileSync(tmpLogo, tinyPngBuffer());
  await page.locator('input[type="file"]').setInputFiles(tmpLogo);

  const uploadRes = await uploadPromise;
  const uploadJson = await uploadRes.json();
  console.log("upload response:", uploadRes.status(), JSON.stringify(uploadJson).slice(0, 240));
  if (!uploadRes.ok() || !uploadJson.ok) throw new Error(`upload failed: ${JSON.stringify(uploadJson)}`);

  await page.locator("textarea").first().fill("Playwright logo note — small test PNG.");

  // -------- Back/forward persistence check --------
  const backBtn = page.locator("button", { hasText: /^\s*Back\s*$/ }).first();
  await backBtn.click();                                // back to Visual Identity
  await clickContinue(page);                            // forward to Logo
  const noteVal = await page.locator("textarea").first().inputValue();
  if (noteVal !== "Playwright logo note — small test PNG.") {
    throw new Error(`Logo note not persisted after Back/Forward. Got: "${noteVal}"`);
  }
  console.log("state persistence OK");

  await clickContinue(page); // to Review

  // -------- Submit --------
  await page.getByTestId("submit-btn").click();

  const submitRes = await submitPromise;
  const submitJson = await submitRes.json();
  console.log("submit response:", submitRes.status());
  console.log(JSON.stringify(submitJson, null, 2).slice(0, 1500));

  if (!submitRes.ok()) throw new Error(`submit http ${submitRes.status()}`);
  if (!submitJson.ok) throw new Error(`submit body not ok: ${JSON.stringify(submitJson).slice(0, 200)}`);
  if (typeof submitJson.contactId !== "string" || !submitJson.contactId.length) {
    throw new Error(`missing contactId in response`);
  }

  console.log("\nSUCCESS.");
  console.log("email     =", email);
  console.log("contactId =", submitJson.contactId);
  console.log("logo url  =", uploadJson.url || "(none returned)");

  await browser.close();
  fs.unlinkSync(tmpLogo);
})().catch((err) => {
  console.error("TEST FAILED:", err);
  process.exit(1);
});

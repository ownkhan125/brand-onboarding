"use client";

import { useEffect, useMemo, useState } from "react";
import {
  STEPS as DEFAULT_STEPS,
  SECTIONS as DEFAULT_SECTIONS,
  visibleFieldsFor,
  isStepValid,
} from "@/lib/onboarding/steps";
import { StepProgress } from "./StepProgress";
import { OptionTile } from "./fields/OptionTile";
import { PillGroup } from "./fields/PillGroup";
import { TextField } from "./fields/TextField";
import { StateSelect } from "./fields/StateSelect";
import { PaletteSelect } from "./fields/PaletteSelect";
import { FontSelect } from "./fields/FontSelect";
import { LogoUpload } from "./fields/LogoUpload";
import { ReviewStep } from "./ReviewStep";
import { downloadBrandGuidePdf } from "@/lib/onboarding/brandGuidePdf";

export function OnboardingClient({
  steps = DEFAULT_STEPS,
  sections = DEFAULT_SECTIONS,
  summary,
  storageKey = "brand-onboarding",
}) {
  const STORAGE_KEY = `${storageKey}:answers-v1`;
  const STEP_KEY = `${storageKey}:step-v1`;

  const [answers, setAnswers] = useState({});
  const [stepIndex, setStepIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [showValidation, setShowValidation] = useState(false);
  const [transitionKey, setTransitionKey] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  // Hydrate from localStorage on mount (client only)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const s = localStorage.getItem(STEP_KEY);
      if (stored) setAnswers(JSON.parse(stored));
      if (s) setStepIndex(Math.min(parseInt(s, 10) || 0, steps.length - 1));
    } catch {}
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [STORAGE_KEY, STEP_KEY]);

  // Persist on change (after hydration to avoid overwriting stored values with initial {})
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
    } catch {}
  }, [answers, hydrated, STORAGE_KEY]);
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STEP_KEY, String(stepIndex));
    } catch {}
  }, [stepIndex, hydrated, STEP_KEY]);

  const step = steps[stepIndex];
  const visibleFields = useMemo(() => visibleFieldsFor(step, answers), [step, answers]);
  const canProceed = useMemo(() => isStepValid(step, answers), [step, answers]);

  const heading = typeof step.heading === "function" ? step.heading(answers) : step.heading;
  const subtitle = typeof step.subtitle === "function" ? step.subtitle(answers) : step.subtitle;

  const setField = (id, v) => setAnswers((a) => ({ ...a, [id]: v }));

  const goNext = () => {
    if (!canProceed) {
      setShowValidation(true);
      return;
    }
    setShowValidation(false);
    if (stepIndex >= steps.length - 1) return;
    setStepIndex((i) => i + 1);
    setTransitionKey((k) => k + 1);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const goBack = () => {
    if (stepIndex === 0) return;
    setShowValidation(false);
    setStepIndex((i) => i - 1);
    setTransitionKey((k) => k + 1);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const goToSection = (idx) => {
    setShowValidation(false);
    setStepIndex(idx);
    setTransitionKey((k) => k + 1);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = async () => {
    if (submitting) return;
    setSubmitError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/onboarding/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        const detail =
          json?.missing?.length ? `Unmapped fields: ${json.missing.join(", ")}` :
          json?.detail ? (typeof json.detail === "string" ? json.detail : JSON.stringify(json.detail)) :
          `Submission failed (${res.status})`;
        throw new Error(detail);
      }
      setSubmitted(true);
      try {
        localStorage.removeItem(STEP_KEY);
      } catch {}
    } catch (err) {
      setSubmitError(err.message || "Submission failed");
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setAnswers({});
    setStepIndex(0);
    setSubmitted(false);
    setShowValidation(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(STEP_KEY);
    } catch {}
  };

  const isLast = stepIndex === steps.length - 1;

  if (submitted) {
    return (
      <SubmittedView
        answers={answers}
        onReset={reset}
        onEdit={() => setSubmitted(false)}
      />
    );
  }

  return (
    <div className="container-page py-10 md:py-14">
      {/* Progress */}
      <div className="rounded-[14px] border border-border bg-card p-4 md:p-5">
        <StepProgress currentIndex={stepIndex} sections={sections} />
      </div>

      {/* Step card */}
      <div
        key={transitionKey}
        className="mt-4 rounded-[14px] border border-border bg-card p-6 md:p-10 animate-[fadeInUp_.35s_ease-out]"
      >
        <div className="flex items-center gap-3 pb-4 border-b border-border">
          <span className="grid place-items-center h-8 w-8 rounded-full bg-[rgba(255,255,255,0.06)] text-foreground text-sm font-semibold border border-border">
            {stepIndex + 1}
          </span>
          <span className="text-xs uppercase tracking-widest text-muted">
            {sections[stepIndex].title}
          </span>
        </div>

        <h1 className="mt-6 text-3xl md:text-5xl font-medium text-foreground">
          {heading}
        </h1>
        {subtitle && (
          <p className="mt-3 text-base text-body max-w-2xl">{subtitle}</p>
        )}

        {/* Fields */}
        <div className="mt-8 space-y-8">
          {step.fields.length === 1 && step.fields[0].type === "review" ? (
            <ReviewStep answers={answers} onEdit={goToSection} summary={summary} />
          ) : (
            visibleFields.map((f) => (
              <FieldRenderer
                key={f.id}
                field={f}
                answers={answers}
                setField={setField}
                showValidation={showValidation}
              />
            ))
          )}
        </div>

        {showValidation && !canProceed && (
          <div
            role="alert"
            className="mt-8 rounded-[12px] border border-brand/40 bg-[rgba(255,98,31,0.06)] px-4 py-3 text-sm text-body"
          >
            Complete the required fields above before continuing.
          </div>
        )}

        {submitError && (
          <div
            role="alert"
            data-testid="submit-error"
            className="mt-8 rounded-[12px] border border-brand/40 bg-[rgba(255,98,31,0.06)] px-4 py-3 text-sm text-body"
          >
            {submitError}
          </div>
        )}
      </div>

      {/* Nav row: Back / Continue */}
      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={goBack}
          disabled={stepIndex === 0}
          className="btn btn-outline py-3 px-5 text-sm disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-current fill-none" strokeWidth="2" aria-hidden>
            <path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back
        </button>

        {isLast ? (
          <button
            type="button"
            onClick={submit}
            disabled={submitting}
            data-testid="submit-btn"
            className="btn btn-primary py-3 px-6 text-sm disabled:opacity-70 disabled:cursor-wait"
          >
            {submitting ? "Submitting…" : "Submit"}
            <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-current fill-none" strokeWidth="2" aria-hidden>
              <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        ) : (
          <button
            type="button"
            onClick={goNext}
            data-testid="continue-btn"
            aria-disabled={!canProceed}
            className={[
              "btn py-3 px-6 text-sm",
              canProceed ? "btn-primary" : "btn-secondary opacity-70 cursor-not-allowed",
            ].join(" ")}
          >
            Continue
            <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-current fill-none" strokeWidth="2" aria-hidden>
              <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}
      </div>

      {/* Local keyframes — kept scoped to this page via inline style tag */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

// -----------------------------------------------------------------------
// Field renderer — dispatches on field.type
// -----------------------------------------------------------------------
function FieldRenderer({ field, answers, setField, showValidation }) {
  const val = answers[field.id];
  const invalid = showValidation && field.required && !isFieldFilled(field, val);

  return (
    <fieldset className="w-full">
      {field.label && (
        <legend className="mb-3 flex items-center flex-wrap gap-x-2 gap-y-1 text-sm font-medium text-foreground">
          <span>{field.label}</span>
          {field.subLabel && (
            <span className="text-xs font-normal text-muted">({field.subLabel})</span>
          )}
          {field.hint && (
            <span className="text-xs font-normal text-brand">({field.hint})</span>
          )}
          {invalid && <span className="text-xs text-brand">Required</span>}
        </legend>
      )}
      <FieldBody field={field} answers={answers} val={val} setField={setField} />
    </fieldset>
  );
}

function FieldBody({ field, answers, val, setField }) {
  switch (field.type) {
    case "single-tile": {
      const opts = typeof field.options === "function" ? field.options(answers) : field.options;
      if (!opts || opts.length === 0) {
        return (
          <EmptyState
            title={field.emptyState?.title || "Nothing to choose from"}
            message={field.emptyState?.message || "Go back and complete previous steps."}
          />
        );
      }
      const cols = field.compact
        ? "grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        : field.variant === "rich"
        ? "grid gap-3 lg:grid-cols-2"
        : "grid gap-3 sm:grid-cols-2 lg:grid-cols-3";
      return (
        <div className={cols} role="radiogroup">
          {opts.map((o) => (
            <OptionTile
              key={o.id}
              option={o}
              selected={val?.id === o.id}
              onToggle={() => setField(field.id, o)}
              compact={!!field.compact}
              rich={field.variant === "rich"}
            />
          ))}
        </div>
      );
    }
    case "multi-tile": {
      const opts = typeof field.options === "function" ? field.options(answers) : field.options;
      const arr = Array.isArray(val) ? val : [];
      const cols = field.compact
        ? "grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        : "grid gap-3 sm:grid-cols-2 lg:grid-cols-3";
      return (
        <div className={cols} role="group">
          {opts.map((o) => {
            const on = arr.some((x) => x.id === o.id);
            return (
              <OptionTile
                key={o.id}
                option={o}
                selected={on}
                onToggle={() =>
                  setField(field.id, on ? arr.filter((x) => x.id !== o.id) : [...arr, o])
                }
                compact
                multi
              />
            );
          })}
        </div>
      );
    }
    case "single-pill": {
      const opts = typeof field.options === "function" ? field.options(answers) : field.options;
      return (
        <PillGroup
          options={opts}
          value={val?.id ?? val}
          onChange={(id) => setField(field.id, opts.find((o) => o.id === id))}
        />
      );
    }
    case "multi-pill": {
      const opts = typeof field.options === "function" ? field.options(answers) : field.options;
      const arr = Array.isArray(val) ? val.map((x) => x.id) : [];
      return (
        <PillGroup
          options={opts}
          value={arr}
          onChange={(nextIds) =>
            setField(field.id, opts.filter((o) => nextIds.includes(o.id)))
          }
          multi
        />
      );
    }
    case "text":
      return (
        <TextField
          id={field.id}
          value={val || ""}
          placeholder={field.placeholder}
          inputType={field.inputType || "text"}
          onChange={(v) => setField(field.id, v)}
        />
      );
    case "textarea":
      return (
        <TextField
          id={field.id}
          value={val || ""}
          placeholder={field.placeholder}
          onChange={(v) => setField(field.id, v)}
          multiline
        />
      );
    case "state-select":
      return <StateSelect value={val || ""} onChange={(v) => setField(field.id, v)} />;
    case "palette-select":
      return <PaletteSelect options={field.options} value={val} onChange={(v) => setField(field.id, v)} />;
    case "font-select":
      return <FontSelect options={field.options} value={val} onChange={(v) => setField(field.id, v)} />;
    case "logo-upload":
      return <LogoUpload value={val} onChange={(v) => setField(field.id, v)} />;
    default:
      return null;
  }
}

function isFieldFilled(field, val) {
  if (field.type === "multi-tile" || field.type === "multi-pill") {
    return Array.isArray(val) && val.length >= (field.min || 1);
  }
  if (field.type === "text" || field.type === "textarea") {
    return !!val && !!val.trim();
  }
  return val != null && val !== "";
}

function EmptyState({ title, message }) {
  return (
    <div className="rounded-[14px] border border-dashed border-border bg-[rgba(255,255,255,0.02)] p-8 text-center">
      <div className="mx-auto grid place-items-center h-10 w-10 rounded-full bg-[rgba(255,255,255,0.05)]">
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-muted" strokeWidth="1.8" aria-hidden>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v4M12 16h.01" strokeLinecap="round" />
        </svg>
      </div>
      <p className="mt-3 text-sm text-foreground font-medium">{title}</p>
      <p className="mt-1 text-sm text-muted">{message}</p>
    </div>
  );
}

function SubmittedView({ answers, onReset, onEdit }) {
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState(null);

  const handleDownload = async () => {
    if (downloading) return;
    setDownloadError(null);
    setDownloading(true);
    try {
      await downloadBrandGuidePdf(answers || {});
    } catch (err) {
      setDownloadError(err?.message || "Failed to generate PDF");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="container-page py-24 text-center max-w-2xl mx-auto">
      <div className="mx-auto grid place-items-center h-14 w-14 rounded-full bg-brand/15 text-brand shadow-[0_8px_15px_rgba(0,0,0,0.2),inset_0_1px_2px_rgba(255,255,255,0.25)]">
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-none stroke-current" strokeWidth="2.4" aria-hidden>
          <path d="M5 12l4 4 10-10" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <h1 className="mt-6 text-3xl md:text-5xl font-medium text-foreground">
        Onboarding complete
      </h1>
      <p className="mt-3 text-body">
        Thanks — the studio will review the intake and reach out with next steps.
        Download your Brand Guide below to keep a copy of everything you shared.
      </p>

      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <button
          type="button"
          onClick={handleDownload}
          disabled={downloading}
          data-testid="download-pdf-btn"
          className="btn btn-primary py-3 px-6 text-sm disabled:opacity-70 disabled:cursor-wait"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-current fill-none" strokeWidth="2" aria-hidden>
            <path d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {downloading ? "Preparing PDF…" : "Download Brand Guide PDF"}
        </button>
        <button type="button" onClick={onEdit} className="btn btn-outline py-3 px-6 text-sm">
          Review answers
        </button>
        <button type="button" onClick={onReset} className="btn btn-ghost py-3 px-6 text-sm">
          Start over
        </button>
      </div>

      {downloadError && (
        <p role="alert" className="mt-4 text-sm text-brand">
          {downloadError}
        </p>
      )}
    </div>
  );
}

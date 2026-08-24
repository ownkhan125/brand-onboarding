"use client";

import { US_STATES } from "@/lib/onboarding/steps";

export function StateSelect({ value, onChange }) {
  return (
    <div>
      <div
        className="grid gap-1.5 sm:gap-2"
        style={{ gridTemplateColumns: "repeat(auto-fill, minmax(58px, 1fr))" }}
        role="radiogroup"
        aria-label="Select your state"
      >
        {US_STATES.map((s) => {
          const on = value === s;
          return (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(s)}
              className={[
                "h-10 rounded-[10px] border text-sm font-medium transition-all",
                "focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2",
                on
                  ? "border-brand bg-brand text-white shadow-[0_8px_15px_rgba(0,0,0,0.2),inset_0_1px_2px_rgba(255,255,255,0.25)]"
                  : "border-border bg-[rgba(255,255,255,0.03)] text-body hover:border-white/25 hover:text-foreground",
              ].join(" ")}
            >
              {s}
            </button>
          );
        })}
      </div>
      {value && (
        <p className="mt-3 text-xs text-muted">
          Selected: <span className="text-body">{value}</span>
        </p>
      )}
    </div>
  );
}

"use client";

import { SECTIONS as DEFAULT_SECTIONS } from "@/lib/onboarding/steps";

export function StepProgress({ currentIndex, sections = DEFAULT_SECTIONS }) {
  const percent = Math.round(((currentIndex + 1) / sections.length) * 100);
  const active = sections[currentIndex];

  return (
    <div className="w-full">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span
            aria-hidden
            className="grid place-items-center h-8 w-8 shrink-0 rounded-full bg-brand text-black text-sm font-semibold shadow-[0_8px_15px_rgba(0,0,0,0.2),inset_0_1px_2px_rgba(255,255,255,0.25)]"
          >
            {currentIndex + 1}
          </span>
          <span className="text-foreground font-medium truncate">
            {active.title}
            <span className="ml-2 text-sm font-normal text-muted">
              of {sections.length} steps
            </span>
          </span>
        </div>
        <span className="text-sm font-semibold text-brand">{percent}%</span>
      </div>

      <div className="mt-3 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${sections.length}, minmax(0, 1fr))` }}>
        {sections.map((_, i) => (
          <div
            key={i}
            className={[
              "h-1.5 rounded-full transition-colors",
              i < currentIndex
                ? "bg-brand/70"
                : i === currentIndex
                ? "bg-brand"
                : "bg-white/10",
            ].join(" ")}
          />
        ))}
      </div>
    </div>
  );
}

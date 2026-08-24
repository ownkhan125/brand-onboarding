"use client";

/**
 * Reusable tile for single/multi-select option grids.
 * Falls back to a plain button if `motion` is unavailable.
 */
export function OptionTile({
  option,
  selected,
  onToggle,
  compact = false,
  rich = false,
  multi = false,
}) {
  const role = multi ? "checkbox" : "radio";
  return (
    <button
      type="button"
      role={role}
      aria-checked={selected}
      onClick={onToggle}
      className={[
        "group relative w-full text-left transition-all duration-200",
        "rounded-[14px] border p-4",
        compact ? "sm:p-4" : "sm:p-5",
        selected
          ? "border-brand bg-[rgba(255,98,31,0.08)]"
          : "border-border bg-card hover:border-white/25 hover:bg-[rgba(30,30,30,0.7)]",
        "focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2",
      ].join(" ")}
    >
      <span className="flex items-start gap-3">
        <span
          className={[
            "mt-0.5 grid place-items-center h-5 w-5 shrink-0 rounded-full border transition-colors",
            selected
              ? "border-brand bg-brand"
              : "border-white/25 bg-transparent group-hover:border-white/60",
          ].join(" ")}
        >
          {selected && (
            <svg viewBox="0 0 24 24" className="h-3 w-3 stroke-black" aria-hidden>
              <path d="M5 12l4 4 10-10" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </span>

        <span className="flex-1 min-w-0">
          <span className="block text-foreground font-medium text-[15px] leading-snug">
            {option.title}
          </span>
          {option.tagline && (
            <span className="block mt-1 text-xs uppercase tracking-widest text-brand">
              {option.tagline}
            </span>
          )}
          {option.quote && (
            <span className="block mt-2 italic text-sm text-body">
              &ldquo;{option.quote}&rdquo;
            </span>
          )}
          {option.desc && (
            <span className="block mt-1 text-sm text-body/85 leading-relaxed">
              {option.desc}
            </span>
          )}
          {rich && option.best && (
            <span className="block mt-3 text-xs text-muted">
              <span className="font-semibold text-body">Best for:</span> {option.best}
            </span>
          )}
        </span>
      </span>
    </button>
  );
}

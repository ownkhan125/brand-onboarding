"use client";

export function FontSelect({ options, value, onChange }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {options.map((f) => {
        const on = value?.id === f.id;
        return (
          <button
            key={f.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(f)}
            className={[
              "text-left rounded-[14px] border p-5 transition-all",
              "focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2",
              on
                ? "border-brand bg-[rgba(255,98,31,0.06)]"
                : "border-border bg-card hover:border-white/25",
            ].join(" ")}
          >
            <div
              className="text-3xl md:text-4xl font-medium text-foreground leading-tight"
              style={{ fontFamily: `${f.headline}, var(--font-display), serif` }}
            >
              Aa Bb Cc
            </div>
            <div
              className="mt-2 text-sm text-body"
              style={{ fontFamily: `${f.body}, var(--font-body), sans-serif` }}
            >
              {f.sample}
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-3">
              <span className="text-foreground font-medium">{f.name}</span>
              <span className="text-xs text-muted">{f.headline} · {f.body}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}

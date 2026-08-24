"use client";

export function PaletteSelect({ options, value, onChange }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {options.map((p) => {
        const on = value?.id === p.id;
        return (
          <button
            key={p.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(p)}
            className={[
              "text-left rounded-[14px] border p-4 transition-all",
              "focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2",
              on
                ? "border-brand bg-[rgba(255,98,31,0.06)]"
                : "border-border bg-card hover:border-white/25",
            ].join(" ")}
          >
            <div className="flex overflow-hidden rounded-[10px] border border-border h-11">
              {p.colors.map((c, i) => (
                <span key={i} className="flex-1" style={{ background: c }} aria-hidden />
              ))}
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-3">
              <span className="text-foreground font-medium">{p.name}</span>
              <span className="text-xs text-muted">{p.colors.length} colors</span>
            </div>
            <p className="mt-1 text-sm text-body">{p.desc}</p>
          </button>
        );
      })}
    </div>
  );
}

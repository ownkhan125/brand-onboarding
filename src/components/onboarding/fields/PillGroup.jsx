"use client";

export function PillGroup({ options, value, onChange, multi = false }) {
  const isSelected = (id) =>
    multi ? Array.isArray(value) && value.includes(id) : value === id;

  const toggle = (id) => {
    if (multi) {
      const cur = Array.isArray(value) ? value : [];
      onChange(cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]);
    } else {
      onChange(id);
    }
  };

  return (
    <div className="flex flex-wrap gap-2" role={multi ? "group" : "radiogroup"}>
      {options.map((o) => {
        const on = isSelected(o.id);
        return (
          <button
            key={o.id}
            type="button"
            role={multi ? "checkbox" : "radio"}
            aria-checked={on}
            onClick={() => toggle(o.id)}
            className={[
              "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all",
              "focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2",
              on
                ? "border-brand bg-brand text-white shadow-[0_8px_15px_rgba(0,0,0,0.2),inset_0_1px_2px_rgba(255,255,255,0.25)]"
                : "border-border bg-[rgba(255,255,255,0.03)] text-body hover:border-white/25 hover:text-foreground",
            ].join(" ")}
          >
            {multi && (
              <span
                aria-hidden
                className={[
                  "grid place-items-center h-4 w-4 rounded-sm border transition-colors",
                  on ? "border-white bg-white/90" : "border-white/40",
                ].join(" ")}
              >
                {on && (
                  <svg viewBox="0 0 24 24" className="h-3 w-3 stroke-black" aria-hidden>
                    <path d="M5 12l4 4 10-10" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
            )}
            {o.title}
          </button>
        );
      })}
    </div>
  );
}

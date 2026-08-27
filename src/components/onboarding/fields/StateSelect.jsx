"use client";

const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA",
  "HI","ID","IL","IN","IA","KS","KY","LA","ME","MD",
  "MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC",
  "SD","TN","TX","UT","VT","VA","WA","WV","WI","WY",
];

const US_STATE_NAMES = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California",
  CO: "Colorado", CT: "Connecticut", DE: "Delaware", FL: "Florida", GA: "Georgia",
  HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa",
  KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland",
  MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri",
  MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey",
  NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio",
  OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina",
  SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont",
  VA: "Virginia", WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
};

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
          Selected: <span className="text-body">{US_STATE_NAMES[value] || value}</span>
        </p>
      )}
    </div>
  );
}

"use client";

export function TextField({
  id,
  label,
  subLabel,
  hint,
  placeholder,
  value,
  onChange,
  required = false,
  multiline = false,
  inputType = "text",
}) {
  const El = multiline ? "textarea" : "input";
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground">
          <span>{label}</span>
          {required && <span className="text-brand">*</span>}
          {subLabel && (
            <span className="text-xs font-normal text-muted">({subLabel})</span>
          )}
        </label>
      )}
      <El
        id={id}
        name={id}
        type={multiline ? undefined : inputType}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={multiline ? 4 : undefined}
        className={[
          "w-full rounded-[12px] border border-border bg-[rgba(255,255,255,0.03)]",
          "px-4 py-3 text-[15px] text-foreground placeholder:text-muted",
          "transition-colors duration-200",
          "hover:border-white/25",
          "focus:outline-none focus:border-brand focus:bg-[rgba(255,98,31,0.05)]",
          multiline ? "min-h-[110px] resize-y" : "h-12",
        ].join(" ")}
      />
      {hint && <p className="mt-2 text-xs text-muted">{hint}</p>}
    </div>
  );
}

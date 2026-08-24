"use client";

import { useRef, useState } from "react";

export function LogoUpload({ value, onChange }) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  const setFile = (file) => {
    if (!file) return onChange(null);
    onChange({
      name: file.name,
      size: file.size,
      type: file.type,
    });
  };

  return (
    <div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const f = e.dataTransfer.files?.[0];
          if (f) setFile(f);
        }}
        className={[
          "w-full rounded-[14px] border-2 border-dashed p-6 text-center transition-colors",
          "focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2",
          dragOver
            ? "border-brand bg-[rgba(255,98,31,0.06)]"
            : "border-border bg-[rgba(255,255,255,0.02)] hover:border-white/30",
        ].join(" ")}
      >
        <div className="mx-auto grid place-items-center h-10 w-10 rounded-full bg-[rgba(255,98,31,0.12)] text-brand">
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8" aria-hidden>
            <path d="M12 16V4m0 0l-4 4m4-4l4 4M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="mt-3 text-sm text-foreground font-medium">
          {value ? value.name : "Drop your logo or click to upload"}
        </p>
        <p className="mt-1 text-xs text-muted">
          {value
            ? `${(value.size / 1024).toFixed(1)} KB · ${value.type || "unknown"}`
            : "SVG, PNG, or PDF"}
        </p>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept=".svg,.png,.jpg,.jpeg,.pdf"
        className="sr-only"
        onChange={(e) => setFile(e.target.files?.[0])}
      />
      {value && (
        <button
          type="button"
          className="mt-3 text-xs text-muted hover:text-foreground underline underline-offset-4"
          onClick={() => setFile(null)}
        >
          Remove file
        </button>
      )}
    </div>
  );
}

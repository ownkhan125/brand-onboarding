"use client";

import { useRef, useState } from "react";

export function LogoUpload({ value, onChange }) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const upload = async (file) => {
    setError(null);
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file, file.name);
      const res = await fetch("/api/onboarding/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json?.error || `Upload failed (${res.status})`);
      }
      onChange({
        name: json.name,
        size: json.size,
        type: json.type,
        url: json.url || null,
        fileId: json.fileId || null,
      });
    } catch (err) {
      setError(err.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const setFile = (file) => {
    if (!file) return onChange(null);
    upload(file);
  };

  return (
    <div>
      <button
        type="button"
        disabled={uploading}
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
          uploading ? "opacity-70 cursor-wait" : "",
          dragOver
            ? "border-brand bg-[rgba(255,98,31,0.06)]"
            : "border-border bg-[rgba(255,255,255,0.02)] hover:border-white/30",
        ].join(" ")}
      >
        <div className="mx-auto grid place-items-center h-10 w-10 rounded-full bg-[rgba(255,98,31,0.12)] text-brand">
          {uploading ? (
            <svg viewBox="0 0 24 24" className="h-5 w-5 animate-spin fill-none stroke-current" strokeWidth="2" aria-hidden>
              <path d="M12 3a9 9 0 019 9" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8" aria-hidden>
              <path d="M12 16V4m0 0l-4 4m4-4l4 4M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>
        <p className="mt-3 text-sm text-foreground font-medium">
          {uploading ? "Uploading…" : value ? value.name : "Drop your logo or click to upload"}
        </p>
        <p className="mt-1 text-xs text-muted">
          {value
            ? `${(value.size / 1024).toFixed(1)} KB · ${value.type || "unknown"}${value.url ? " · uploaded" : ""}`
            : "SVG, PNG, JPG, WebP, or PDF (max 10 MB)"}
        </p>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept=".svg,.png,.jpg,.jpeg,.webp,.pdf"
        className="sr-only"
        onChange={(e) => setFile(e.target.files?.[0])}
      />
      {error && (
        <p role="alert" className="mt-2 text-xs text-brand">
          {error}
        </p>
      )}
      {value && !uploading && (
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

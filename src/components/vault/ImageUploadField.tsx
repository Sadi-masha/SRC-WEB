"use client";

import { useState, type ChangeEvent } from "react";
import { Upload } from "lucide-react";

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder: "members" | "projects" | "achievements" | "events" | "site";
  placeholder?: string;
}

export function ImageUploadField({
  label,
  value,
  onChange,
  folder,
  placeholder = "https://... or /images/...",
}: ImageUploadFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setErr(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const res = await fetch("/api/src-vault/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.message || "Upload failed");
      }
      onChange(data.url);
    } catch (error) {
      setErr(error instanceof Error ? error.message : "Upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div>
      <label className="block text-[12px] font-medium text-ink">{label}</label>
      <div className="mt-1.5 flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 rounded-[4px] border border-hairline bg-surface-lowest px-3 py-2 text-[13px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
        />
        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border border-hairline bg-surface-low px-3 py-2 text-[12px] font-medium text-ink transition-colors hover:border-ink">
          <Upload className="h-3.5 w-3.5" />
          <span>{uploading ? "..." : "Upload"}</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleFileChange}
            disabled={uploading}
            className="sr-only"
          />
        </label>
      </div>
      {err && <p className="mt-1 text-[11.5px] text-error">{err}</p>}
    </div>
  );
}

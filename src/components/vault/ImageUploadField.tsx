"use client";

import { useState, type ChangeEvent } from "react";
import { Upload } from "lucide-react";
import { createPublicSupabaseClient } from "@/lib/supabase/client";

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder: "members" | "projects" | "achievements" | "events" | "site" | "promo";
  mediaType?: "image" | "video";
  placeholder?: string;
}

const MAX_IMAGE_BYTES = 20 * 1024 * 1024; // 20 MB
const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50 MB

export function ImageUploadField({
  label,
  value,
  onChange,
  folder,
  mediaType = "image",
  placeholder = "https://... or /images/...",
}: ImageUploadFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const maxBytes = mediaType === "video" ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
    if (file.size > maxBytes) {
      setErr(
        mediaType === "video"
          ? "Video must be 50 MB or smaller."
          : "Image must be 20 MB or smaller."
      );
      e.target.value = "";
      return;
    }

    setUploading(true);
    setErr(null);
    try {
      const res = await fetch("/api/src-vault/upload-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileName: file.name,
          contentType: file.type,
          folder,
          kind: mediaType,
          size: file.size,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.message || "Upload failed");
      }

      const sb = createPublicSupabaseClient();
      if (!sb) {
        throw new Error("Supabase is not configured.");
      }

      const fallbackType = mediaType === "video" ? "video/mp4" : "application/octet-stream";
      const { error } = await sb.storage
        .from("src-media")
        .uploadToSignedUrl(data.path, data.token, file, {
          contentType: file.type || fallbackType,
          upsert: false,
        });

      if (error) {
        throw new Error(error.message || "Upload failed");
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
            accept={mediaType === "video" ? "video/*" : "image/*"}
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

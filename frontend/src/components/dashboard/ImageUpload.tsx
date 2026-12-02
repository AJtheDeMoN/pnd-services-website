"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { uploadUrl } from "@/lib/api";
import { Button } from "@/components/ui/Button";

// The backend runs on Vercel, which rejects request bodies over 4.5 MB.
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

export function ImageUpload({
  value,
  onChange,
}: {
  value: string | null;
  onChange: (path: string | null) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const preview = uploadUrl(value);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_UPLOAD_BYTES) {
      setError("Image is larger than 4 MB. Please resize or compress it and try again.");
      if (inputRef.current) inputRef.current.value = "";
      return;
    }

    setUploading(true);
    setError(null);
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        credentials: "include",
        body,
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "Upload failed");
      }
      const data: { url: string } = await res.json();
      onChange(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      {preview && (
        <div className="relative mb-2 h-32 w-48 overflow-hidden rounded-md border border-slate-200">
          <Image src={preview} alt="Preview" fill className="object-cover" />
        </div>
      )}
      <div className="flex items-center gap-3">
        <input ref={inputRef} type="file" accept="image/*" onChange={handleFileChange} className="text-sm" />
        {uploading && <span className="text-xs text-slate-400">Uploading…</span>}
        {value && (
          <Button type="button" variant="secondary" onClick={() => onChange(null)}>
            Remove
          </Button>
        )}
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}

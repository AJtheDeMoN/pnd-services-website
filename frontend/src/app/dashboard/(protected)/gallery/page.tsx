"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { apiFetch, uploadUrl } from "@/lib/api";
import type { GalleryImage } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Field";
import { ImageUpload } from "@/components/dashboard/ImageUpload";

type Draft = { imageUrl: string | null; caption: string; order: number };

const emptyDraft: Draft = { imageUrl: null, caption: "", order: 0 };

export default function GalleryAdminPage() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [draft, setDraft] = useState<Draft>(emptyDraft);

  async function load() {
    setImages(await apiFetch<GalleryImage[]>("/api/gallery"));
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!draft.imageUrl) {
      alert("Please upload an image first.");
      return;
    }
    await apiFetch("/api/gallery", { method: "POST", body: JSON.stringify(draft) });
    setDraft(emptyDraft);
    await load();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this image?")) return;
    await apiFetch(`/api/gallery/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold text-slate-900">Gallery</h1>
      <p className="mt-1 text-sm text-slate-500">Photos shown on the public Gallery page.</p>

      <form onSubmit={handleCreate} className="mt-8 space-y-3 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-sm font-semibold text-slate-900">Add image</h2>
        <ImageUpload value={draft.imageUrl} onChange={(url) => setDraft({ ...draft, imageUrl: url })} />
        <div>
          <Label htmlFor="caption">Caption</Label>
          <Input
            id="caption"
            value={draft.caption}
            onChange={(e) => setDraft({ ...draft, caption: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="order">Order</Label>
          <Input
            id="order"
            type="number"
            value={draft.order}
            onChange={(e) => setDraft({ ...draft, order: Number(e.target.value) })}
          />
        </div>
        <Button type="submit">Add image</Button>
      </form>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {images.map((image) => {
          const src = uploadUrl(image.imageUrl);
          return (
            <div key={image.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              {src && (
                <div className="relative aspect-square">
                  <Image src={src} alt={image.caption ?? "Gallery photo"} fill className="object-cover" />
                </div>
              )}
              <div className="p-3">
                {image.caption && <p className="truncate text-xs text-slate-600">{image.caption}</p>}
                <Button variant="danger" className="mt-2 w-full" onClick={() => handleDelete(image.id)}>
                  Delete
                </Button>
              </div>
            </div>
          );
        })}
        {images.length === 0 && <p className="col-span-full text-sm text-slate-400">No images yet.</p>}
      </div>
    </div>
  );
}

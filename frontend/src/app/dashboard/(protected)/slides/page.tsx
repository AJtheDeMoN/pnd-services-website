"use client";

import { useEffect, useState } from "react";
import { apiFetch, uploadUrl } from "@/lib/api";
import type { HeroSlide } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Field";
import { ImageUpload } from "@/components/dashboard/ImageUpload";
import Image from "next/image";

type Draft = {
  imageUrl: string | null;
  headline: string;
  subtext: string;
  linkUrl: string;
  order: number;
  active: boolean;
};

const emptyDraft: Draft = { imageUrl: null, headline: "", subtext: "", linkUrl: "", order: 0, active: true };

export default function SlidesAdminPage() {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [draft, setDraft] = useState<Draft>(emptyDraft);

  async function load() {
    setSlides(await apiFetch<HeroSlide[]>("/api/slides/admin"));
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
    await apiFetch("/api/slides", { method: "POST", body: JSON.stringify(draft) });
    setDraft(emptyDraft);
    await load();
  }

  async function toggleActive(slide: HeroSlide) {
    await apiFetch(`/api/slides/${slide.id}`, {
      method: "PUT",
      body: JSON.stringify({ active: !slide.active }),
    });
    await load();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this slide?")) return;
    await apiFetch(`/api/slides/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold text-slate-900">Hero Slides</h1>
      <p className="mt-1 text-sm text-slate-500">The homepage slider (3-5 images recommended).</p>

      <form onSubmit={handleCreate} className="mt-8 space-y-3 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-sm font-semibold text-slate-900">Add slide</h2>
        <ImageUpload value={draft.imageUrl} onChange={(url) => setDraft({ ...draft, imageUrl: url })} />
        <div>
          <Label htmlFor="headline">Headline</Label>
          <Input
            id="headline"
            value={draft.headline}
            onChange={(e) => setDraft({ ...draft, headline: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="subtext">Subtext</Label>
          <Input
            id="subtext"
            value={draft.subtext}
            onChange={(e) => setDraft({ ...draft, subtext: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="linkUrl">Link URL (optional)</Label>
          <Input
            id="linkUrl"
            value={draft.linkUrl}
            onChange={(e) => setDraft({ ...draft, linkUrl: e.target.value })}
            placeholder="/services"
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
        <Button type="submit">Add slide</Button>
      </form>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {slides.map((slide) => {
          const src = uploadUrl(slide.imageUrl);
          return (
            <div key={slide.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              {src && (
                <div className="relative h-32 w-full">
                  <Image src={src} alt={slide.headline ?? "Slide"} fill className="object-cover" />
                </div>
              )}
              <div className="p-4">
                <p className="font-medium text-slate-900">{slide.headline || "(no headline)"}</p>
                <p className="mt-1 text-xs text-slate-400">Order {slide.order} · {slide.active ? "Active" : "Inactive"}</p>
                <div className="mt-3 flex gap-2">
                  <Button variant="secondary" onClick={() => toggleActive(slide)}>
                    {slide.active ? "Deactivate" : "Activate"}
                  </Button>
                  <Button variant="danger" onClick={() => handleDelete(slide.id)}>
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
        {slides.length === 0 && <p className="text-sm text-slate-400">No slides yet.</p>}
      </div>
    </div>
  );
}

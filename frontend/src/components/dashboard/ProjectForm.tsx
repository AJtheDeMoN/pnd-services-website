"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { apiFetch } from "@/lib/api";
import type { Project } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Input, Label, Textarea } from "@/components/ui/Field";
import { ImageUpload } from "@/components/dashboard/ImageUpload";

type Draft = {
  title: string;
  slug: string;
  summary: string;
  body: string;
  location: string;
  coverImage: string | null;
  published: boolean;
  order: number;
};

function toDraft(project?: Project): Draft {
  return {
    title: project?.title ?? "",
    slug: project?.slug ?? "",
    summary: project?.summary ?? "",
    body: project?.body ?? "",
    location: project?.location ?? "",
    coverImage: project?.coverImage ?? null,
    published: project?.published ?? true,
    order: project?.order ?? 0,
  };
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function ProjectForm({ project }: { project?: Project }) {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft>(toDraft(project));
  const [slugTouched, setSlugTouched] = useState(Boolean(project));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      if (project) {
        await apiFetch(`/api/projects/${project.id}`, { method: "PUT", body: JSON.stringify(draft) });
      } else {
        await apiFetch("/api/projects", { method: "POST", body: JSON.stringify(draft) });
      }
      router.push("/dashboard/projects");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save project");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-4">
      <div>
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          required
          value={draft.title}
          onChange={(e) => {
            const title = e.target.value;
            setDraft((d) => ({
              ...d,
              title,
              slug: slugTouched ? d.slug : slugify(title),
            }));
          }}
        />
      </div>
      <div>
        <Label htmlFor="slug">Slug</Label>
        <Input
          id="slug"
          required
          value={draft.slug}
          onChange={(e) => {
            setSlugTouched(true);
            setDraft({ ...draft, slug: e.target.value });
          }}
        />
      </div>
      <div>
        <Label htmlFor="location">Location</Label>
        <Input id="location" value={draft.location} onChange={(e) => setDraft({ ...draft, location: e.target.value })} />
      </div>
      <div>
        <Label htmlFor="summary">Summary</Label>
        <Textarea
          id="summary"
          rows={2}
          value={draft.summary}
          onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
        />
      </div>
      <div>
        <Label htmlFor="body">Body</Label>
        <Textarea
          id="body"
          rows={8}
          value={draft.body}
          onChange={(e) => setDraft({ ...draft, body: e.target.value })}
        />
      </div>
      <div>
        <Label htmlFor="coverImage">Cover Image</Label>
        <ImageUpload value={draft.coverImage} onChange={(url) => setDraft({ ...draft, coverImage: url })} />
      </div>
      <div className="flex items-center gap-2">
        <input
          id="published"
          type="checkbox"
          checked={draft.published}
          onChange={(e) => setDraft({ ...draft, published: e.target.checked })}
        />
        <Label htmlFor="published">Published</Label>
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

      {error && <p className="text-sm text-red-600">{error}</p>}

      <Button type="submit" disabled={saving}>
        {saving ? "Saving…" : project ? "Save changes" : "Create project"}
      </Button>
    </form>
  );
}

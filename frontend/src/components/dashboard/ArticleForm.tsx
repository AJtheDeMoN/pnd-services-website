"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { apiFetch } from "@/lib/api";
import type { Article } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Input, Label, Textarea } from "@/components/ui/Field";
import { ImageUpload } from "@/components/dashboard/ImageUpload";

type Draft = {
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  coverImage: string | null;
  published: boolean;
};

function toDraft(article?: Article): Draft {
  return {
    title: article?.title ?? "",
    slug: article?.slug ?? "",
    excerpt: article?.excerpt ?? "",
    body: article?.body ?? "",
    coverImage: article?.coverImage ?? null,
    published: article?.published ?? true,
  };
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function ArticleForm({ article }: { article?: Article }) {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft>(toDraft(article));
  const [slugTouched, setSlugTouched] = useState(Boolean(article));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      if (article) {
        await apiFetch(`/api/articles/${article.id}`, { method: "PUT", body: JSON.stringify(draft) });
      } else {
        await apiFetch("/api/articles", { method: "POST", body: JSON.stringify(draft) });
      }
      router.push("/dashboard/articles");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save article");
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
        <Label htmlFor="excerpt">Excerpt</Label>
        <Textarea
          id="excerpt"
          rows={2}
          value={draft.excerpt}
          onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })}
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

      {error && <p className="text-sm text-red-600">{error}</p>}

      <Button type="submit" disabled={saving}>
        {saving ? "Saving…" : article ? "Save changes" : "Create article"}
      </Button>
    </form>
  );
}

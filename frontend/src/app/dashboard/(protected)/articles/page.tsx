"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import type { Article } from "@/lib/types";
import { Button } from "@/components/ui/Button";

export default function ArticlesAdminPage() {
  const [articles, setArticles] = useState<Article[]>([]);

  async function load() {
    setArticles(await apiFetch<Article[]>("/api/articles/admin"));
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(id: string) {
    if (!confirm("Delete this article?")) return;
    await apiFetch(`/api/articles/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Resources / Articles</h1>
          <p className="mt-1 text-sm text-slate-500">Shown on the public Resources page.</p>
        </div>
        <Link href="/dashboard/articles/new">
          <Button>New article</Button>
        </Link>
      </div>

      <div className="mt-8 space-y-3">
        {articles.map((article) => (
          <div key={article.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5">
            <div>
              <p className="font-medium text-slate-900">{article.title}</p>
              <p className="text-xs text-slate-400">
                /{article.slug} · {article.published ? "Published" : "Draft"}
              </p>
            </div>
            <div className="flex gap-2">
              <Link href={`/dashboard/articles/${article.id}`}>
                <Button variant="secondary">Edit</Button>
              </Link>
              <Button variant="danger" onClick={() => handleDelete(article.id)}>
                Delete
              </Button>
            </div>
          </div>
        ))}
        {articles.length === 0 && <p className="text-sm text-slate-400">No articles yet.</p>}
      </div>
    </div>
  );
}

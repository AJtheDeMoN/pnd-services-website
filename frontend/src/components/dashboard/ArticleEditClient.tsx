"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import type { Article } from "@/lib/types";
import { ArticleForm } from "@/components/dashboard/ArticleForm";

export function ArticleEditClient({ id }: { id: string }) {
  const [article, setArticle] = useState<Article | null>(null);

  useEffect(() => {
    apiFetch<Article>(`/api/articles/admin/${id}`).then(setArticle);
  }, [id]);

  if (!article) return <p className="text-sm text-slate-400">Loading…</p>;

  return <ArticleForm article={article} />;
}

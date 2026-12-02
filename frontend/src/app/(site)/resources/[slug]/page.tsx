import { notFound } from "next/navigation";
import { ApiError, publicFetch } from "@/lib/api";
import type { Article } from "@/lib/types";

async function getArticle(slug: string): Promise<Article | null> {
  try {
    return await publicFetch<Article>(`/api/articles/slug/${slug}`);
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) return null;
    throw err;
  }
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold text-slate-900">{article.title}</h1>
      {article.publishedAt && (
        <p className="mt-2 text-sm text-slate-400">
          {new Date(article.publishedAt).toLocaleDateString()}
        </p>
      )}
      {article.body && (
        <div className="mt-8 whitespace-pre-wrap text-slate-700 leading-relaxed">{article.body}</div>
      )}
    </article>
  );
}

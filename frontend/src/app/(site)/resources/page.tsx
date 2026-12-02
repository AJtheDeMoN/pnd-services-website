import type { Metadata } from "next";
import Link from "next/link";
import { publicFetch } from "@/lib/api";
import type { Article } from "@/lib/types";

export const metadata: Metadata = { title: "Resources | PnD Services" };

export default async function ResourcesPage() {
  const articles = await publicFetch<Article[]>("/api/articles");

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold text-slate-900">Resources</h1>
      <p className="mt-2 max-w-2xl text-slate-600">Guides, reports and news from PnD Services.</p>

      <div className="mt-10 divide-y divide-slate-200">
        {articles.map((article) => (
          <Link key={article.id} href={`/resources/${article.slug}`} className="block py-6 group">
            <h2 className="text-lg font-medium text-slate-900 group-hover:text-slate-600">
              {article.title}
            </h2>
            {article.publishedAt && (
              <p className="mt-1 text-xs text-slate-400">
                {new Date(article.publishedAt).toLocaleDateString()}
              </p>
            )}
            {article.excerpt && <p className="mt-2 text-sm text-slate-600">{article.excerpt}</p>}
          </Link>
        ))}
        {articles.length === 0 && (
          <p className="py-6 text-sm text-slate-400">No resources published yet.</p>
        )}
      </div>
    </div>
  );
}

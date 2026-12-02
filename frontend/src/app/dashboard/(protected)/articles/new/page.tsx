import { ArticleForm } from "@/components/dashboard/ArticleForm";

export default function NewArticlePage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-900">New Article</h1>
      <div className="mt-8">
        <ArticleForm />
      </div>
    </div>
  );
}

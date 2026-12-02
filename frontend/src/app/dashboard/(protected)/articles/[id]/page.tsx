import { ArticleEditClient } from "@/components/dashboard/ArticleEditClient";

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-900">Edit Article</h1>
      <div className="mt-8">
        <ArticleEditClient id={id} />
      </div>
    </div>
  );
}

import Image from "next/image";
import { notFound } from "next/navigation";
import { ApiError, publicFetch, uploadUrl } from "@/lib/api";
import type { Project } from "@/lib/types";

async function getProject(slug: string): Promise<Project | null> {
  try {
    return await publicFetch<Project>(`/api/projects/slug/${slug}`);
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) return null;
    throw err;
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) notFound();

  const cover = uploadUrl(project.coverImage);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      {cover && (
        <div className="relative mb-8 h-64 w-full overflow-hidden rounded-xl sm:h-80">
          <Image src={cover} alt={project.title} fill className="object-cover" />
        </div>
      )}
      <h1 className="text-3xl font-semibold text-slate-900">{project.title}</h1>
      {project.location && <p className="mt-2 text-sm text-slate-400">{project.location}</p>}
      {project.summary && <p className="mt-4 text-lg text-slate-600">{project.summary}</p>}
      {project.body && (
        <div className="mt-8 whitespace-pre-wrap text-slate-700 leading-relaxed">{project.body}</div>
      )}
    </article>
  );
}

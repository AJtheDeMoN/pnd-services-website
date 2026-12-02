import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { publicFetch, uploadUrl } from "@/lib/api";
import type { Project } from "@/lib/types";

export const metadata: Metadata = { title: "Projects | PnD Services" };

export default async function ProjectsPage() {
  const projects = await publicFetch<Project[]>("/api/projects");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold text-slate-900">Projects</h1>
      <p className="mt-2 max-w-2xl text-slate-600">A selection of our planning and development work.</p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const cover = uploadUrl(project.coverImage);
          return (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="overflow-hidden rounded-xl border border-slate-200 transition hover:border-slate-400 hover:shadow-sm"
            >
              {cover && (
                <div className="relative h-40 w-full">
                  <Image src={cover} alt={project.title} fill className="object-cover" />
                </div>
              )}
              <div className="p-5">
                <h2 className="font-medium text-slate-900">{project.title}</h2>
                {project.location && <p className="mt-1 text-xs text-slate-400">{project.location}</p>}
                {project.summary && <p className="mt-2 text-sm text-slate-600">{project.summary}</p>}
              </div>
            </Link>
          );
        })}
        {projects.length === 0 && (
          <p className="text-sm text-slate-400">No projects published yet.</p>
        )}
      </div>
    </div>
  );
}

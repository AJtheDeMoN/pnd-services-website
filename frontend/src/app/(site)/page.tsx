import Link from "next/link";
import { HeroSlider } from "@/components/site/HeroSlider";
import { publicFetch } from "@/lib/api";
import type { HeroSlide, Project } from "@/lib/types";

export default async function HomePage() {
  const [slides, projects] = await Promise.all([
    publicFetch<HeroSlide[]>("/api/slides"),
    publicFetch<Project[]>("/api/projects"),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <HeroSlider slides={slides} />

      <section className="mt-16 grid gap-8 sm:grid-cols-2">
        <Link
          href="/services#plan"
          className="rounded-xl border border-slate-200 p-8 transition hover:border-slate-400 hover:shadow-sm"
        >
          <h2 className="text-xl font-semibold text-slate-900">Plan</h2>
          <p className="mt-2 text-sm text-slate-600">
            Planning advice, pre-application support, planning reports, project management,
            due diligence, strategic planning, planning permits and progress tracking.
          </p>
        </Link>

        <Link
          href="/services#development"
          className="rounded-xl border border-slate-200 p-8 transition hover:border-slate-400 hover:shadow-sm"
        >
          <h2 className="text-xl font-semibold text-slate-900">Development</h2>
          <p className="mt-2 text-sm text-slate-600">
            Strategic land development advice, pre-investment analysis, growth prospects
            reporting, key milestones, due diligence and development compliance.
          </p>
        </Link>
      </section>

      {projects.length > 0 && (
        <section className="mt-16">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-900">Recent Projects</h2>
            <Link href="/projects" className="text-sm font-medium text-slate-600 hover:text-slate-950">
              View all →
            </Link>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {projects.slice(0, 3).map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="rounded-xl border border-slate-200 p-5 transition hover:border-slate-400 hover:shadow-sm"
              >
                <h3 className="font-medium text-slate-900">{project.title}</h3>
                {project.summary && <p className="mt-2 text-sm text-slate-600">{project.summary}</p>}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

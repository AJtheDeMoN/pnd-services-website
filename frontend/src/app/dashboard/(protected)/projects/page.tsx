"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import type { Project } from "@/lib/types";
import { Button } from "@/components/ui/Button";

export default function ProjectsAdminPage() {
  const [projects, setProjects] = useState<Project[]>([]);

  async function load() {
    setProjects(await apiFetch<Project[]>("/api/projects/admin"));
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(id: string) {
    if (!confirm("Delete this project?")) return;
    await apiFetch(`/api/projects/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Projects</h1>
          <p className="mt-1 text-sm text-slate-500">Case studies shown on the public Projects page.</p>
        </div>
        <Link href="/dashboard/projects/new">
          <Button>New project</Button>
        </Link>
      </div>

      <div className="mt-8 space-y-3">
        {projects.map((project) => (
          <div key={project.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5">
            <div>
              <p className="font-medium text-slate-900">{project.title}</p>
              <p className="text-xs text-slate-400">
                /{project.slug} · {project.published ? "Published" : "Draft"}
              </p>
            </div>
            <div className="flex gap-2">
              <Link href={`/dashboard/projects/${project.id}`}>
                <Button variant="secondary">Edit</Button>
              </Link>
              <Button variant="danger" onClick={() => handleDelete(project.id)}>
                Delete
              </Button>
            </div>
          </div>
        ))}
        {projects.length === 0 && <p className="text-sm text-slate-400">No projects yet.</p>}
      </div>
    </div>
  );
}

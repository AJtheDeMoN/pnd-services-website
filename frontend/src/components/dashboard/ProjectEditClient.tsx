"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import type { Project } from "@/lib/types";
import { ProjectForm } from "@/components/dashboard/ProjectForm";

export function ProjectEditClient({ id }: { id: string }) {
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    apiFetch<Project>(`/api/projects/admin/${id}`).then(setProject);
  }, [id]);

  if (!project) return <p className="text-sm text-slate-400">Loading…</p>;

  return <ProjectForm project={project} />;
}

import { ProjectForm } from "@/components/dashboard/ProjectForm";

export default function NewProjectPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-900">New Project</h1>
      <div className="mt-8">
        <ProjectForm />
      </div>
    </div>
  );
}

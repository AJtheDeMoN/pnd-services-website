import { ProjectEditClient } from "@/components/dashboard/ProjectEditClient";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-900">Edit Project</h1>
      <div className="mt-8">
        <ProjectEditClient id={id} />
      </div>
    </div>
  );
}

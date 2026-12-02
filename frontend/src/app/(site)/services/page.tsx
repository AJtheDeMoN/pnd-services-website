import type { Metadata } from "next";
import { publicFetch } from "@/lib/api";
import type { ServiceItem } from "@/lib/types";

export const metadata: Metadata = { title: "Services | PnD Services" };

function ServiceGroup({ title, id, items }: { title: string; id: string; items: ServiceItem[] }) {
  return (
    <div id={id} className="scroll-mt-24">
      <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.id} className="rounded-xl border border-slate-200 p-5">
            <h3 className="font-medium text-slate-900">{item.title}</h3>
            {item.description && <p className="mt-1 text-sm text-slate-600">{item.description}</p>}
          </div>
        ))}
        {items.length === 0 && (
          <p className="text-sm text-slate-400">No items yet — add some from the dashboard.</p>
        )}
      </div>
    </div>
  );
}

export default async function ServicesPage() {
  const services = await publicFetch<ServiceItem[]>("/api/services");
  const planItems = services.filter((s) => s.category === "PLAN");
  const developmentItems = services.filter((s) => s.category === "DEVELOPMENT");

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">Plan &amp; Development Services</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Advice and delivery across every stage of planning and land development.
        </p>
      </div>

      <ServiceGroup title="Plan" id="plan" items={planItems} />
      <ServiceGroup title="Development" id="development" items={developmentItems} />
    </div>
  );
}

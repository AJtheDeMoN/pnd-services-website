"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import type { ServiceCategory, ServiceItem } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Input, Label, Textarea } from "@/components/ui/Field";

type Draft = { category: ServiceCategory; title: string; description: string; order: number };

const emptyDraft: Draft = { category: "PLAN", title: "", description: "", order: 0 };

export default function ServicesAdminPage() {
  const [items, setItems] = useState<ServiceItem[]>([]);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<Draft>(emptyDraft);

  async function load() {
    setItems(await apiFetch<ServiceItem[]>("/api/services"));
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await apiFetch("/api/services", { method: "POST", body: JSON.stringify(draft) });
    setDraft(emptyDraft);
    await load();
  }

  function startEdit(item: ServiceItem) {
    setEditingId(item.id);
    setEditDraft({
      category: item.category,
      title: item.title,
      description: item.description ?? "",
      order: item.order,
    });
  }

  async function handleUpdate(id: string) {
    await apiFetch(`/api/services/${id}`, { method: "PUT", body: JSON.stringify(editDraft) });
    setEditingId(null);
    await load();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this service item?")) return;
    await apiFetch(`/api/services/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold text-slate-900">Services</h1>
      <p className="mt-1 text-sm text-slate-500">
        Items shown under Plan &amp; Development on the public site.
      </p>

      <form onSubmit={handleCreate} className="mt-8 space-y-3 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-sm font-semibold text-slate-900">Add item</h2>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label htmlFor="new-category">Category</Label>
            <select
              id="new-category"
              value={draft.category}
              onChange={(e) => setDraft({ ...draft, category: e.target.value as ServiceCategory })}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="PLAN">Plan</option>
              <option value="DEVELOPMENT">Development</option>
            </select>
          </div>
          <div>
            <Label htmlFor="new-order">Order</Label>
            <Input
              id="new-order"
              type="number"
              value={draft.order}
              onChange={(e) => setDraft({ ...draft, order: Number(e.target.value) })}
            />
          </div>
        </div>
        <div>
          <Label htmlFor="new-title">Title</Label>
          <Input
            id="new-title"
            required
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="new-description">Description</Label>
          <Textarea
            id="new-description"
            rows={2}
            value={draft.description}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
          />
        </div>
        <Button type="submit">Add item</Button>
      </form>

      <div className="mt-8 space-y-3">
        {items.map((item) => (
          <div key={item.id} className="rounded-xl border border-slate-200 bg-white p-5">
            {editingId === item.id ? (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={editDraft.category}
                    onChange={(e) =>
                      setEditDraft({ ...editDraft, category: e.target.value as ServiceCategory })
                    }
                    className="rounded-md border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value="PLAN">Plan</option>
                    <option value="DEVELOPMENT">Development</option>
                  </select>
                  <Input
                    type="number"
                    value={editDraft.order}
                    onChange={(e) => setEditDraft({ ...editDraft, order: Number(e.target.value) })}
                  />
                </div>
                <Input
                  value={editDraft.title}
                  onChange={(e) => setEditDraft({ ...editDraft, title: e.target.value })}
                />
                <Textarea
                  rows={2}
                  value={editDraft.description}
                  onChange={(e) => setEditDraft({ ...editDraft, description: e.target.value })}
                />
                <div className="flex gap-2">
                  <Button onClick={() => handleUpdate(item.id)}>Save</Button>
                  <Button variant="secondary" onClick={() => setEditingId(null)}>
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    {item.category}
                  </p>
                  <p className="font-medium text-slate-900">{item.title}</p>
                  {item.description && <p className="mt-1 text-sm text-slate-600">{item.description}</p>}
                </div>
                <div className="flex shrink-0 gap-2">
                  <Button variant="secondary" onClick={() => startEdit(item)}>
                    Edit
                  </Button>
                  <Button variant="danger" onClick={() => handleDelete(item.id)}>
                    Delete
                  </Button>
                </div>
              </div>
            )}
          </div>
        ))}
        {items.length === 0 && <p className="text-sm text-slate-400">No service items yet.</p>}
      </div>
    </div>
  );
}

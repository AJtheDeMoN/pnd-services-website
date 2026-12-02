"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import type { ContactMessage } from "@/lib/types";
import { Button } from "@/components/ui/Button";

export default function MessagesAdminPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  async function load() {
    setMessages(await apiFetch<ContactMessage[]>("/api/contact"));
  }

  useEffect(() => {
    load();
  }, []);

  async function toggleRead(message: ContactMessage) {
    await apiFetch(`/api/contact/${message.id}`, {
      method: "PATCH",
      body: JSON.stringify({ read: !message.read }),
    });
    await load();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this message?")) return;
    await apiFetch(`/api/contact/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold text-slate-900">Messages</h1>
      <p className="mt-1 text-sm text-slate-500">Submissions from the Get in Touch form.</p>

      <div className="mt-8 space-y-3">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`rounded-xl border p-5 ${
              message.read ? "border-slate-200 bg-white" : "border-slate-300 bg-slate-50"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-medium text-slate-900">
                  {message.name} · <a href={`mailto:${message.email}`} className="underline">{message.email}</a>
                </p>
                {message.phone && <p className="text-xs text-slate-400">{message.phone}</p>}
                <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{message.message}</p>
                <p className="mt-2 text-xs text-slate-400">
                  {new Date(message.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-2">
                <Button variant="secondary" onClick={() => toggleRead(message)}>
                  {message.read ? "Mark unread" : "Mark read"}
                </Button>
                <Button variant="danger" onClick={() => handleDelete(message.id)}>
                  Delete
                </Button>
              </div>
            </div>
          </div>
        ))}
        {messages.length === 0 && <p className="text-sm text-slate-400">No messages yet.</p>}
      </div>
    </div>
  );
}

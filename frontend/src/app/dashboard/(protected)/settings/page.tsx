"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import type { SiteSettings } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Field";

export default function SettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    apiFetch<SiteSettings>("/api/settings").then(setSettings);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setMessage(null);
    try {
      const updated = await apiFetch<SiteSettings>("/api/settings", {
        method: "PUT",
        body: JSON.stringify(settings),
      });
      setSettings(updated);
      setMessage("Saved.");
    } finally {
      setSaving(false);
    }
  }

  if (!settings) return <p className="text-sm text-slate-400">Loading…</p>;

  function field(key: keyof SiteSettings, label: string, required = false) {
    return (
      <div>
        <Label htmlFor={key}>{label}</Label>
        <Input
          id={key}
          required={required}
          value={(settings![key] as string) ?? ""}
          onChange={(e) => setSettings({ ...settings!, [key]: e.target.value })}
        />
      </div>
    );
  }

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold text-slate-900">Site Settings</h1>
      <p className="mt-1 text-sm text-slate-500">Shown in the header, footer and contact page.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        {field("siteName", "Site Name", true)}
        {field("tagline", "Tagline")}
        {field("contactEmail", "Contact Email", true)}
        {field("contactPhone", "Contact Phone")}
        {field("address", "Address")}
        {field("facebookUrl", "Facebook URL")}
        {field("instagramUrl", "Instagram URL")}
        {field("linkedinUrl", "LinkedIn URL")}

        {message && <p className="text-sm text-emerald-600">{message}</p>}

        <Button type="submit" disabled={saving}>
          {saving ? "Saving…" : "Save changes"}
        </Button>
      </form>
    </div>
  );
}

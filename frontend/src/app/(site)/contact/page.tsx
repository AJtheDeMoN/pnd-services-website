import type { Metadata } from "next";
import { ContactForm } from "@/components/site/ContactForm";
import { publicFetch } from "@/lib/api";
import type { SiteSettings } from "@/lib/types";

export const metadata: Metadata = { title: "Get in Touch | PnD Services" };

export default async function ContactPage() {
  const settings = await publicFetch<SiteSettings>("/api/settings");

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold text-slate-900">Get in Touch</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Send us a message and we&apos;ll get back to you. You can also email us directly at{" "}
        <a href={`mailto:${settings.contactEmail}`} className="underline">
          {settings.contactEmail}
        </a>
        .
      </p>

      <div className="mt-10 max-w-lg">
        <ContactForm />
      </div>
    </div>
  );
}

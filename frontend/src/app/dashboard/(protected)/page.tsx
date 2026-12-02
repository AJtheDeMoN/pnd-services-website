"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import type { Article, ContactMessage, GalleryImage, HeroSlide, Project, ServiceItem } from "@/lib/types";

interface Counts {
  services: number;
  projects: number;
  articles: number;
  gallery: number;
  slides: number;
  unreadMessages: number;
}

export default function DashboardOverviewPage() {
  const [counts, setCounts] = useState<Counts | null>(null);

  useEffect(() => {
    async function load() {
      const [services, projects, articles, gallery, slides, messages] = await Promise.all([
        apiFetch<ServiceItem[]>("/api/services"),
        apiFetch<Project[]>("/api/projects/admin"),
        apiFetch<Article[]>("/api/articles/admin"),
        apiFetch<GalleryImage[]>("/api/gallery"),
        apiFetch<HeroSlide[]>("/api/slides/admin"),
        apiFetch<ContactMessage[]>("/api/contact"),
      ]);
      setCounts({
        services: services.length,
        projects: projects.length,
        articles: articles.length,
        gallery: gallery.length,
        slides: slides.length,
        unreadMessages: messages.filter((m) => !m.read).length,
      });
    }
    load();
  }, []);

  const cards = counts
    ? [
        { label: "Hero Slides", value: counts.slides, href: "/dashboard/slides" },
        { label: "Service Items", value: counts.services, href: "/dashboard/services" },
        { label: "Projects", value: counts.projects, href: "/dashboard/projects" },
        { label: "Articles / Resources", value: counts.articles, href: "/dashboard/articles" },
        { label: "Gallery Images", value: counts.gallery, href: "/dashboard/gallery" },
        { label: "Unread Messages", value: counts.unreadMessages, href: "/dashboard/messages" },
      ]
    : [];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-900">Overview</h1>
      <p className="mt-1 text-sm text-slate-500">Manage your website content from here.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-xl border border-slate-200 bg-white p-6 transition hover:border-slate-400 hover:shadow-sm"
          >
            <p className="text-sm text-slate-500">{card.label}</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">{card.value}</p>
          </Link>
        ))}
        {!counts && <p className="text-sm text-slate-400">Loading…</p>}
      </div>
    </div>
  );
}

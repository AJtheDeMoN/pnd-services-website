"use client";

import Link from "next/link";
import { useState } from "react";
import type { ServiceItem, SiteSettings } from "@/lib/types";

const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/resources", label: "Resources" },
  { href: "/gallery", label: "Gallery" },
];

export function Header({
  settings,
  services,
}: {
  settings: SiteSettings;
  services: ServiceItem[];
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const planItems = services.filter((s) => s.category === "PLAN");
  const developmentItems = services.filter((s) => s.category === "DEVELOPMENT");

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="text-lg font-semibold tracking-tight text-slate-900">
          {settings.siteName}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <div className="group relative">
            <button className="flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-slate-950">
              Plan &amp; Development
              <span aria-hidden className="text-xs">▾</span>
            </button>
            <div className="invisible absolute left-0 top-full grid w-[36rem] grid-cols-2 gap-6 rounded-lg border border-slate-200 bg-white p-6 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Plan</p>
                <ul className="space-y-1">
                  {planItems.map((item) => (
                    <li key={item.id}>
                      <Link href="/services#plan" className="text-sm text-slate-600 hover:text-slate-950">
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Development</p>
                <ul className="space-y-1">
                  {developmentItems.map((item) => (
                    <li key={item.id}>
                      <Link href="/services#development" className="text-sm text-slate-600 hover:text-slate-950">
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-700 hover:text-slate-950"
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/contact"
            className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
          >
            Get in Touch
          </Link>
        </nav>

        <button
          className="text-sm font-medium text-slate-700 md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {mobileOpen && (
        <nav className="flex flex-col gap-1 border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <Link href="/services#plan" className="py-2 text-sm text-slate-700" onClick={() => setMobileOpen(false)}>
            Plan &amp; Development
          </Link>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-2 text-sm text-slate-700"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="py-2 text-sm font-medium text-slate-900"
            onClick={() => setMobileOpen(false)}
          >
            Get in Touch
          </Link>
        </nav>
      )}
    </header>
  );
}

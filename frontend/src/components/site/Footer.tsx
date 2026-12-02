import Link from "next/link";
import type { SiteSettings } from "@/lib/types";

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="text-lg font-semibold text-slate-900">{settings.siteName}</p>
            {settings.tagline && <p className="mt-1 text-sm text-slate-500">{settings.tagline}</p>}
          </div>

          <div className="text-sm text-slate-600">
            <p className="mb-2 font-medium text-slate-900">Contact</p>
            <p>
              <a href={`mailto:${settings.contactEmail}`} className="hover:text-slate-950">
                {settings.contactEmail}
              </a>
            </p>
            {settings.contactPhone && <p>{settings.contactPhone}</p>}
            {settings.address && <p>{settings.address}</p>}
          </div>

          <div className="text-sm text-slate-600">
            <p className="mb-2 font-medium text-slate-900">Explore</p>
            <ul className="space-y-1">
              <li><Link href="/services" className="hover:text-slate-950">Plan &amp; Development</Link></li>
              <li><Link href="/projects" className="hover:text-slate-950">Projects</Link></li>
              <li><Link href="/resources" className="hover:text-slate-950">Resources</Link></li>
              <li><Link href="/gallery" className="hover:text-slate-950">Gallery</Link></li>
              <li><Link href="/contact" className="hover:text-slate-950">Get in Touch</Link></li>
            </ul>
          </div>
        </div>

        <p className="mt-8 border-t border-slate-200 pt-6 text-xs text-slate-400">
          © {new Date().getFullYear()} {settings.siteName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

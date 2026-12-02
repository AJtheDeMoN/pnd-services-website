"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";

const LINKS = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/settings", label: "Site Settings" },
  { href: "/dashboard/slides", label: "Hero Slides" },
  { href: "/dashboard/services", label: "Services" },
  { href: "/dashboard/projects", label: "Projects" },
  { href: "/dashboard/articles", label: "Resources / Articles" },
  { href: "/dashboard/gallery", label: "Gallery" },
  { href: "/dashboard/messages", label: "Messages" },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-5 py-4">
        <p className="font-semibold text-slate-900">PnD Dashboard</p>
        {user && <p className="mt-0.5 truncate text-xs text-slate-400">{user.email}</p>}
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`block rounded-md px-3 py-2 text-sm font-medium ${
                active ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-200 p-3">
        <button
          onClick={async () => {
            await logout();
            router.push("/dashboard/login");
          }}
          className="w-full rounded-md px-3 py-2 text-left text-sm font-medium text-slate-600 hover:bg-slate-100"
        >
          Log out
        </button>
      </div>
    </aside>
  );
}

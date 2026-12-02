import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { publicFetch } from "@/lib/api";
import type { ServiceItem, SiteSettings } from "@/lib/types";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, services] = await Promise.all([
    publicFetch<SiteSettings>("/api/settings"),
    publicFetch<ServiceItem[]>("/api/services"),
  ]);

  return (
    <>
      <Header settings={settings} services={services} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
    </>
  );
}

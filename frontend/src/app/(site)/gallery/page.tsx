import type { Metadata } from "next";
import Image from "next/image";
import { publicFetch, uploadUrl } from "@/lib/api";
import type { GalleryImage } from "@/lib/types";

export const metadata: Metadata = { title: "Gallery | PnD Services" };

export default async function GalleryPage() {
  const images = await publicFetch<GalleryImage[]>("/api/gallery");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold text-slate-900">Gallery</h1>
      <p className="mt-2 max-w-2xl text-slate-600">Photos from our projects and site work.</p>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {images.map((image) => {
          const src = uploadUrl(image.imageUrl);
          if (!src) return null;
          return (
            <figure key={image.id} className="overflow-hidden rounded-lg">
              <div className="relative aspect-square">
                <Image src={src} alt={image.caption ?? "Gallery photo"} fill className="object-cover" />
              </div>
              {image.caption && <figcaption className="mt-1 text-xs text-slate-500">{image.caption}</figcaption>}
            </figure>
          );
        })}
        {images.length === 0 && (
          <p className="col-span-full text-sm text-slate-400">No images yet — add some from the dashboard.</p>
        )}
      </div>
    </div>
  );
}

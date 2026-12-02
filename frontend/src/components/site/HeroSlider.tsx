"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { uploadUrl } from "@/lib/api";
import type { HeroSlide } from "@/lib/types";

export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  if (slides.length === 0) {
    return (
      <div className="flex h-72 items-center justify-center rounded-xl bg-slate-100 text-slate-400 sm:h-96">
        Add hero slides from the dashboard to populate this slider.
      </div>
    );
  }

  const slide = slides[index];

  return (
    <div className="relative h-72 overflow-hidden rounded-xl bg-slate-900 sm:h-96">
      {slides.map((s, i) => {
        const src = uploadUrl(s.imageUrl);
        return (
          <div
            key={s.id}
            className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: i === index ? 1 : 0 }}
          >
            {src && (
              <Image
                src={src}
                alt={s.headline ?? "PnD Services"}
                fill
                priority={i === 0}
                className="object-cover"
              />
            )}
            <div className="absolute inset-0 bg-black/30" />
          </div>
        );
      })}

      <div className="absolute inset-0 flex flex-col items-start justify-end gap-3 p-8 text-white">
        {slide.headline && <h2 className="max-w-lg text-3xl font-semibold">{slide.headline}</h2>}
        {slide.subtext && <p className="max-w-md text-sm text-white/90">{slide.subtext}</p>}
        {slide.linkUrl && (
          <Link
            href={slide.linkUrl}
            className="rounded-md bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-100"
          >
            Learn more
          </Link>
        )}
      </div>

      {slides.length > 1 && (
        <div className="absolute bottom-4 right-4 flex gap-2">
          {slides.map((s, i) => (
            <button
              key={s.id}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 w-2 rounded-full ${i === index ? "bg-white" : "bg-white/40"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

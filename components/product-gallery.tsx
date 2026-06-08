"use client";

import { useState } from "react";
import { Expand } from "lucide-react";
import { ProductImage } from "@/lib/types";
import { SafeProductImage } from "./safe-product-image";

export function ProductGallery({ images, name }: { images: ProductImage[]; name: string }) {
  const [active, setActive] = useState(images[0]);

  return (
    <div className="lg:sticky lg:top-40">
      <div className="relative aspect-square overflow-hidden border border-line bg-white">
        <SafeProductImage src={active.url} alt={active.alt || name} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain p-2 sm:p-4" priority />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 bg-white/95 px-3 py-2 text-xs font-bold text-sumi shadow-sm">
          <Expand className="h-4 w-4" /> <span className="hidden sm:inline">High-resolution view</span>
        </span>
      </div>
      <div className="thin-scrollbar mt-3 flex gap-3 overflow-x-auto pb-1">
        {images.map((image) => (
          <button
            key={image.id}
            onClick={() => setActive(image)}
            aria-label={`View ${image.type} image`}
            className={`relative aspect-square w-20 shrink-0 overflow-hidden border bg-white sm:w-24 ${active.id === image.id ? "border-2 border-accent" : "border-line hover:border-slate-400"}`}
          >
            <SafeProductImage src={image.url} alt={image.alt} fill sizes="96px" className="object-contain p-1" />
          </button>
        ))}
      </div>
    </div>
  );
}

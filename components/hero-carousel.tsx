"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  { image: "/marketplace-assets/hero/hero-electronics-mega-sale.webp", href: "/products?category=electronics", alt: "Electronics mega sale", width: 1717, height: 916 },
  { image: "/marketplace-assets/hero/hero-fashion-festival.webp", href: "/products?category=fashion", alt: "Fashion festival", width: 1718, height: 916 },
  { image: "/marketplace-assets/hero/hero-fashion-collection.webp", href: "/products?category=fashion", alt: "New fashion collection", width: 1718, height: 916 },
  { image: "/marketplace-assets/hero/hero-home-comfort.webp", href: "/products?category=home-living", alt: "Home and living comfort sale", width: 1661, height: 947 }
];

export function HeroCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, []);

  const move = (direction: number) => setActive((current) => (current + direction + slides.length) % slides.length);

  return (
    <section className="overflow-hidden border border-line bg-white shadow-sm">
      <div className="relative aspect-[1718/916] w-full overflow-hidden bg-white">
        <Link href={slides[active].href} aria-label={slides[active].alt} className="block h-full w-full">
            <Image
              src={slides[active].image}
              alt={slides[active].alt}
              fill
              priority={active === 0}
              quality={82}
              sizes="(max-width: 640px) 100vw, 1440px"
              className="object-fill"
            />
        </Link>
      </div>
      <div className="flex min-h-11 items-center justify-between gap-2 border-t border-white/10 bg-white px-3 py-1">
        <p className="truncate text-xs font-black text-sumi">{slides[active].alt}</p>
        <div className="flex items-center gap-2">
          <div className="mr-2 flex gap-1.5">
            {slides.map((slide, index) => (
              <button key={slide.image} onClick={() => setActive(index)} aria-label={`Show banner ${index + 1}`} className={`h-1.5 rounded-full transition-all ${active === index ? "w-6 bg-accent" : "w-1.5 bg-slate-300 hover:bg-slate-500"}`} />
            ))}
          </div>
          <button onClick={() => move(-1)} aria-label="Previous banner" className="hidden h-8 w-8 place-items-center border border-line text-ink transition hover:border-accent hover:text-accent sm:grid"><ChevronLeft className="h-4 w-4" /></button>
          <button onClick={() => move(1)} aria-label="Next banner" className="hidden h-8 w-8 place-items-center border border-line text-ink transition hover:border-accent hover:text-accent sm:grid"><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BadgeCheck, Check, Heart, ShoppingCart, Star, Truck } from "lucide-react";
import { formatMoney, getSeller } from "@/lib/data";
import { Product } from "@/lib/types";
import { useCart } from "./cart-context";
import { SafeProductImage } from "./safe-product-image";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const seller = getSeller(product.sellerId);
  const [saved, setSaved] = useState(false);
  const imageClass = product.categoryId === "automotive" || product.categoryId === "office"
    ? "object-contain p-1 transition duration-500 group-hover:scale-[1.03]"
    : "scale-[1.04] object-contain p-1 transition duration-500 group-hover:scale-[1.07]";

  useEffect(() => {
    try {
      const wishlist = JSON.parse(localStorage.getItem("nexmart-wishlist") ?? "[]") as string[];
      setSaved(wishlist.includes(product.id));
    } catch {
      setSaved(false);
    }
  }, [product.id]);

  const toggleWishlist = () => {
    const nextSaved = !saved;
    setSaved(nextSaved);
    try {
      const wishlist = JSON.parse(localStorage.getItem("nexmart-wishlist") ?? "[]") as string[];
      const next = nextSaved ? [...new Set([...wishlist, product.id])] : wishlist.filter((id) => id !== product.id);
      localStorage.setItem("nexmart-wishlist", JSON.stringify(next));
    } catch {
      // Keep the button usable if storage is unavailable.
    }
  };

  return (
    <article className="product-card group flex min-w-0 flex-col border border-line bg-white p-3 transition hover:border-slate-300 hover:shadow-lift">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="product-card-media relative aspect-square overflow-hidden bg-white">
          <SafeProductImage
            src={product.images[0].url}
            alt={product.images[0].alt}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className={imageClass}
          />
          <span className="absolute left-2 top-2 border border-rose-200 bg-rose-50 px-2.5 py-1 text-[10px] font-black uppercase text-rose-700 shadow-sm">
            Save {Math.round(((product.price - product.discountPrice) / product.price) * 100)}%
          </span>
        </div>
      </Link>
      <div className="flex flex-col pt-2.5">
        <p className="product-card-brand truncate text-xs font-bold uppercase text-slate-500">{product.brand}</p>
        <Link href={`/products/${product.slug}`} className="product-card-title mt-1 line-clamp-2 min-h-10 text-sm font-bold leading-5 text-ink hover:text-accent">
          {product.name}
        </Link>
        <div className="mt-2 flex items-center gap-1 text-xs text-sumi">
          <Star className="h-4 w-4 fill-gold text-gold" />
          <span className="font-bold">{product.rating}</span>
          <span>({product.reviewCount})</span>
          <span className="ml-auto hidden items-center gap-1 truncate text-[11px] min-[480px]:flex">
            {seller?.verified && <BadgeCheck className="h-3.5 w-3.5 text-accent" />}
            {seller?.verified ? "Verified" : "New"}
          </span>
        </div>
        <div className="mt-2.5 flex items-end gap-2">
          <span className="product-card-price text-lg font-black">{formatMoney(product.discountPrice)}</span>
          <span className="hidden text-sm text-slate-400 line-through min-[430px]:inline">{formatMoney(product.price)}</span>
        </div>
        <p className="product-card-delivery mt-1.5 flex items-center gap-1 text-[11px] font-bold text-accent">
          <Truck className="h-3.5 w-3.5" />
          Fast tracked delivery
        </p>
        <div className="mt-2.5 grid grid-cols-[1fr_42px] gap-2 pt-2.5">
          <button
            onClick={() => addItem(product.id)}
            className="flex h-10 items-center justify-center gap-2 rounded-md bg-ink px-3 text-sm font-bold text-white transition hover:bg-accent"
          >
            <ShoppingCart className="h-4 w-4" />
            Add
          </button>
          <button onClick={toggleWishlist} className="grid h-10 place-items-center rounded-md border border-line hover:bg-mist" aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}>
            {saved ? <Check className="h-4 w-4 text-accent" /> : <Heart className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </article>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Check, Heart, Minus, Plus, ShoppingCart, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { Product } from "@/lib/types";
import { useCart } from "./cart-context";

export function ProductActions({ product }: { product: Product }) {
  const { addItem } = useCart();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes[0]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const wishlist = JSON.parse(localStorage.getItem("nexmart-wishlist") ?? "[]") as string[];
      setSaved(wishlist.includes(product.id));
    } catch {
      setSaved(false);
    }
  }, [product.id]);

  const addQuantity = () => Array.from({ length: quantity }).forEach(() => addItem(product.id));

  const buyNow = () => {
    addQuantity();
    router.push("/checkout");
  };

  const toggleWishlist = () => {
    const nextSaved = !saved;
    setSaved(nextSaved);
    try {
      const wishlist = JSON.parse(localStorage.getItem("nexmart-wishlist") ?? "[]") as string[];
      const next = nextSaved ? [...new Set([...wishlist, product.id])] : wishlist.filter((id) => id !== product.id);
      localStorage.setItem("nexmart-wishlist", JSON.stringify(next));
    } catch {
      // Keep the control usable if storage is unavailable.
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <p className="mb-2 text-sm font-black">Color</p>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((entry) => (
            <button
              key={entry}
              onClick={() => setColor(entry)}
              className={`rounded-md border px-4 py-2 text-sm font-bold ${color === entry ? "border-accent bg-teal-50 text-accent" : "border-line"}`}
            >
              {entry}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 text-sm font-black">Size / Variant</p>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((entry) => (
            <button
              key={entry}
              onClick={() => setSize(entry)}
              className={`rounded-md border px-4 py-2 text-sm font-bold ${size === entry ? "border-accent bg-teal-50 text-accent" : "border-line"}`}
            >
              {entry}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 text-sm font-black">Quantity</p>
        <div className="flex h-11 w-36 items-center justify-between rounded-md border border-line">
          <button className="grid h-11 w-11 place-items-center" onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity">
            <Minus className="h-4 w-4" />
          </button>
          <span className="font-black">{quantity}</span>
          <button className="grid h-11 w-11 place-items-center" onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity">
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_52px]">
        <button
          onClick={addQuantity}
          className="flex h-13 items-center justify-center gap-2 rounded-md bg-ink px-5 py-4 text-sm font-black text-white hover:bg-accent"
        >
          <ShoppingCart className="h-5 w-5" />
          Add to cart
        </button>
        <button
          onClick={buyNow}
          className="flex h-13 items-center justify-center gap-2 rounded-md bg-vermilion px-5 py-4 text-sm font-black text-white hover:bg-orange-700"
        >
          <Zap className="h-5 w-5" />
          Buy now
        </button>
        <button onClick={toggleWishlist} className="grid h-13 place-items-center rounded-md border border-line py-4 hover:bg-mist" aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}>
          {saved ? <Check className="h-5 w-5 text-accent" /> : <Heart className="h-5 w-5" />}
        </button>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-white p-3 shadow-[0_-8px_30px_rgba(17,24,39,0.12)] sm:hidden">
        <button onClick={addQuantity} className="flex h-12 items-center justify-center gap-2 bg-ink text-sm font-black text-white"><ShoppingCart className="h-5 w-5" /> Add to cart</button>
        <button onClick={buyNow} className="flex h-12 items-center justify-center gap-2 bg-vermilion text-sm font-black text-white"><Zap className="h-5 w-5" /> Buy now</button>
      </div>
    </div>
  );
}

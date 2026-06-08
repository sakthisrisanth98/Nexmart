"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "./product-card";
import { products } from "@/lib/data";

export function WishlistGrid() {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      setIds(JSON.parse(localStorage.getItem("nexmart-wishlist") ?? "[]") as string[]);
    } catch {
      setIds([]);
    }
  }, []);

  const saved = products.filter((product) => ids.includes(product.id));

  if (!saved.length) {
    return <div className="border border-line bg-mist p-8 text-sm text-sumi">Your wishlist is empty. Use the heart button on any product card to save it here.</div>;
  }

  return <div className="product-grid">{saved.map((product) => <ProductCard key={product.id} product={product} />)}</div>;
}

"use client";

import Link from "next/link";
import { Check, Minus, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { formatMoney, products } from "@/lib/data";
import { useCart } from "./cart-context";
import { SafeProductImage } from "./safe-product-image";

export function CartView() {
  const { items, updateQuantity, removeItem, subtotal, discount, tax, delivery, total } = useCart();
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [savedItems, setSavedItems] = useState<string[]>([]);
  const enriched = items
    .map((item) => ({ ...item, product: products.find((product) => product.id === item.productId) }))
    .filter((item) => item.product);

  return (
    <main className="container-shell py-7 sm:py-10">
      <h1 className="text-3xl font-black">Shopping cart</h1>
      <p className="mt-2 text-sm text-sumi">Stock validation, coupon simulation, tax, delivery, and secure checkout summary.</p>
      <div className="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-[1fr_360px] lg:gap-8">
        <section className="space-y-4">
          {enriched.length === 0 && (
            <div className="border border-line bg-white px-6 py-16 text-center">
              <p className="text-xl font-black">Your cart is ready for something great.</p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-sumi">Explore verified products, compare sellers, and return here when you are ready to check out.</p>
              <Link href="/products" className="mt-5 inline-flex bg-ink px-6 py-3 text-sm font-black text-white hover:bg-accent">Continue shopping</Link>
            </div>
          )}
          {enriched.map(({ product, quantity }) => product && (
            <article key={product.id} className="grid grid-cols-[88px_1fr] gap-3 rounded-md border border-line bg-white p-3 sm:grid-cols-[120px_1fr_auto] sm:gap-4 sm:p-4">
              <div className="relative aspect-square overflow-hidden rounded-md bg-mist">
                <SafeProductImage src={product.images[0].url} alt={product.images[0].alt} fill sizes="120px" className="object-contain" />
              </div>
              <div>
                <p className="text-xs font-black uppercase text-accent">{product.brand}</p>
                <Link href={`/products/${product.slug}`} className="mt-1 block font-black">{product.name}</Link>
                <p className="mt-2 text-sm text-sumi">{product.stockQuantity} in stock · Save for later available</p>
                <button onClick={() => setSavedItems((current) => [...new Set([...current, product.id])])} className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-accent">
                  {savedItems.includes(product.id) && <Check className="h-4 w-4" />}
                  {savedItems.includes(product.id) ? "Saved for later" : "Save for later"}
                </button>
              </div>
              <div className="col-span-2 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3 sm:col-span-1 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                <p className="text-lg font-black">{formatMoney(product.discountPrice * quantity)}</p>
                <div className="flex h-10 items-center rounded-md border border-line">
                  <button className="grid h-10 w-10 place-items-center" onClick={() => updateQuantity(product.id, quantity - 1)} aria-label="Decrease">
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-black">{quantity}</span>
                  <button className="grid h-10 w-10 place-items-center" onClick={() => updateQuantity(product.id, quantity + 1)} aria-label="Increase">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <button onClick={() => removeItem(product.id)} className="grid h-10 w-10 place-items-center rounded-md border border-line text-vermilion" aria-label="Remove">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </section>
        <aside className="h-fit rounded-md border border-line bg-white p-5 shadow-soft lg:sticky lg:top-40 lg:p-6">
          <h2 className="text-xl font-black">Order summary</h2>
          <div className="mt-5 flex gap-2">
            <input value={coupon} onChange={(event) => setCoupon(event.target.value)} className="h-11 min-w-0 flex-1 rounded-md border border-line px-3 text-sm outline-none focus:border-accent" placeholder="Coupon code" />
            <button onClick={() => setCouponApplied(Boolean(coupon.trim()))} className="rounded-md bg-mist px-4 text-sm font-black hover:bg-teal-50 hover:text-accent">Apply</button>
          </div>
          {couponApplied && <p className="mt-2 flex items-center gap-1 text-xs font-bold text-accent"><Check className="h-4 w-4" /> Demo coupon applied</p>}
          <div className="mt-5 space-y-3 text-sm">
            <p className="flex justify-between"><span>Subtotal</span><b>{formatMoney(subtotal)}</b></p>
            <p className="flex justify-between text-accent"><span>Discount</span><b>-{formatMoney(discount)}</b></p>
            <p className="flex justify-between"><span>Tax</span><b>{formatMoney(tax)}</b></p>
            <p className="flex justify-between"><span>Delivery</span><b>{delivery === 0 ? "Free" : formatMoney(delivery)}</b></p>
          </div>
          <div className="mt-5 border-t border-line pt-5">
            <p className="flex justify-between text-xl font-black"><span>Total</span><span>{formatMoney(total)}</span></p>
            {enriched.length ? (
              <Link href="/checkout" className="mt-5 flex h-12 items-center justify-center rounded-md bg-ink text-sm font-black text-white hover:bg-accent">Secure checkout</Link>
            ) : (
              <button disabled className="mt-5 flex h-12 w-full cursor-not-allowed items-center justify-center rounded-md bg-slate-200 text-sm font-black text-slate-500">Add products to checkout</button>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
}

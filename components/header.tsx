"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { BadgePercent, Heart, HelpCircle, MapPin, Menu, Search, ShoppingCart, Sparkles, Store, UserRound } from "lucide-react";
import { categories, products } from "@/lib/data";
import { useCart } from "./cart-context";
import { BrandLogo } from "./brand-logo";
import { productSearchScore } from "@/lib/search";

export function Header() {
  const { count } = useCart();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const deferredQuery = useDeferredValue(query);
  const router = useRouter();

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    if (query.trim()) router.push(`/products?search=${encodeURIComponent(query.trim())}`);
  };

  const suggestions = useMemo(() => {
    if (!deferredQuery.trim()) {
      return ["iPhone cases", "laptop for programming", "rice cleanser", "ergonomic keyboard"];
    }
    return products
      .map((product) => ({ product, score: productSearchScore(product, deferredQuery) }))
      .filter(({ score }) => score > 0)
      .sort((left, right) => right.score - left.score)
      .slice(0, 4)
      .map(({ product }) => product.name);
  }, [deferredQuery]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white shadow-sm">
      <div className="bg-ink text-white">
        <div className="container-shell flex h-8 items-center justify-between gap-4 text-[11px] font-semibold">
          <p className="truncate">Verified sellers · Secure checkout · Free delivery over $100</p>
          <nav className="hidden items-center gap-5 md:flex">
            <Link href="/deals" className="flex items-center gap-1.5 hover:text-teal-200"><BadgePercent className="h-3.5 w-3.5" /> Deals</Link>
            <Link href="/seller" className="flex items-center gap-1.5 hover:text-teal-200"><Store className="h-3.5 w-3.5" /> Sell on Nexmart</Link>
            <Link href="/help-center" className="flex items-center gap-1.5 hover:text-teal-200"><HelpCircle className="h-3.5 w-3.5" /> Help</Link>
          </nav>
        </div>
      </div>
      <div className="container-shell relative flex min-h-[64px] items-center gap-2 py-2 pr-36 md:min-h-[74px] md:gap-3 md:py-0 md:pr-0 lg:gap-5">
        <BrandLogo />
        <Link href="/login" className="hidden h-11 shrink-0 items-center gap-2 border border-line px-3 text-xs font-black text-sumi hover:border-accent hover:text-accent lg:flex">
          <MapPin className="h-4 w-4" />
          Deliver to
          <span className="text-ink">Your address</span>
        </Link>
        <form onSubmit={submitSearch} className="group relative hidden flex-1 md:block">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-12 w-full border-2 border-ink bg-white pl-12 pr-28 text-sm outline-none transition focus:border-accent focus:ring-4 focus:ring-teal-50"
            placeholder="Search products, brands, sellers, and categories"
          />
          <button type="submit" className="absolute right-0 top-0 flex h-12 w-24 items-center justify-center gap-2 bg-ink text-xs font-black text-white hover:bg-accent">
            <Search className="h-4 w-4" /> Search
          </button>
          <div className="absolute left-0 right-0 top-[52px] hidden border border-line bg-white p-2 shadow-lift group-focus-within:block">
            {suggestions.map((item) => (
              <Link
                key={item}
                href={`/products?search=${encodeURIComponent(item)}`}
                className="flex items-center gap-2 px-3 py-2 text-sm text-sumi hover:bg-mist"
              >
                <Sparkles className="h-4 w-4 text-accent" />
                {item}
              </Link>
            ))}
          </div>
        </form>
        <nav className="header-actions ml-auto flex items-center gap-2">
          <Link className="hidden h-10 w-10 place-items-center border border-line hover:bg-mist sm:grid" href="/wishlist" aria-label="Wishlist">
            <Heart className="h-5 w-5" />
          </Link>
          <Link className="grid h-10 w-10 place-items-center border border-line hover:bg-mist" href="/login" aria-label="Account">
            <UserRound className="h-5 w-5" />
          </Link>
          <Link className="relative grid h-10 w-10 place-items-center bg-ink text-white hover:bg-accent" href="/cart" aria-label="Cart">
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-vermilion px-1 text-xs font-bold">
                {count}
              </span>
            )}
          </Link>
          <button onClick={() => setMenuOpen((open) => !open)} className="grid h-10 w-10 place-items-center border border-line lg:hidden" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
        </nav>
      </div>
      <div className="container-shell pb-2 md:hidden">
        <form onSubmit={submitSearch} className="flex h-11 border border-line bg-white">
          <Search className="ml-3 h-4 w-4 self-center text-slate-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-w-0 flex-1 px-3 text-sm outline-none"
            placeholder="Search products and brands"
            aria-label="Search Nexmart"
          />
          <button type="submit" className="w-12 bg-ink text-white" aria-label="Submit search">
            <Search className="mx-auto h-4 w-4" />
          </button>
        </form>
      </div>
      {menuOpen && (
        <div className="border-t border-line bg-white lg:hidden">
          <nav className="container-shell grid grid-cols-2 gap-px bg-line py-px">
            <Link href="/deals" className="bg-white px-4 py-3 text-sm font-bold">Deals</Link>
            <Link href="/orders" className="bg-white px-4 py-3 text-sm font-bold">My orders</Link>
            <Link href="/seller" className="bg-white px-4 py-3 text-sm font-bold">Sell on Nexmart</Link>
            <Link href="/help-center" className="bg-white px-4 py-3 text-sm font-bold">Help center</Link>
            {categories.slice(0, 15).map((category) => (
              <Link key={category.id} href={`/products?category=${category.slug}`} className="bg-white px-4 py-3 text-sm font-bold">
                {category.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
      <div className="border-t border-line">
        <div className="container-shell thin-scrollbar mobile-edge-scroll flex gap-0 overflow-x-auto">
          <Link href="/products" className="shrink-0 border-x border-line bg-ink px-5 py-3 text-xs font-black text-white">All categories</Link>
          {categories.slice(0, 15).map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.slug}`}
              className="shrink-0 whitespace-nowrap border-r border-line px-4 py-3 text-xs font-bold text-sumi hover:bg-mist hover:text-accent"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}

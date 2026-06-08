import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export function BrandLogo({ footer = false }: { footer?: boolean }) {
  return (
    <Link href="/" className={`inline-flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5 ${footer ? "" : "max-w-[190px] sm:max-w-none"}`} aria-label="Nexmart home">
      <span className={`brand-mark grid shrink-0 place-items-center text-white shadow-sm ${footer ? "h-12 w-12" : "h-10 w-10"}`}>
        <ShoppingBag className={footer ? "h-6 w-6" : "h-5 w-5"} strokeWidth={2.2} />
      </span>
      <span className="min-w-0 leading-none">
        <span className={`block truncate font-black tracking-normal text-ink ${footer ? "text-2xl" : "text-lg sm:text-xl"}`}>
          NEX<span className="text-accent">MART</span>
        </span>
        <span className="mt-1 block truncate text-[7px] font-bold uppercase tracking-[0.12em] text-slate-500 sm:text-[8px] sm:tracking-[0.16em]">Next Generation Marketplace</span>
      </span>
    </Link>
  );
}

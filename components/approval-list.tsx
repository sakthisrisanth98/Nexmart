"use client";

import { useState } from "react";
import { Check, ExternalLink } from "lucide-react";
import Link from "next/link";
import { formatMoney } from "@/lib/data";
import { Product } from "@/lib/types";

export function ApprovalList({ products }: { products: Product[] }) {
  const [approved, setApproved] = useState<string[]>([]);

  return (
    <div className="mt-4 divide-y divide-line">
      {products.map((product) => (
        <div key={product.id} className="flex items-center justify-between gap-4 py-3 text-sm">
          <div>
            <Link href={`/products/${product.slug}`} className="inline-flex items-center gap-1 font-bold hover:text-accent">{product.name}<ExternalLink className="h-3.5 w-3.5" /></Link>
            <p className="text-sumi">{product.sku} · {formatMoney(product.discountPrice)}</p>
          </div>
          <button onClick={() => setApproved((current) => [...new Set([...current, product.id])])} className={`inline-flex items-center gap-1 px-3 py-2 font-black ${approved.includes(product.id) ? "bg-teal-50 text-accent" : "bg-ink text-white hover:bg-accent"}`}>
            {approved.includes(product.id) && <Check className="h-4 w-4" />}
            {approved.includes(product.id) ? "Approved" : "Approve"}
          </button>
        </div>
      ))}
    </div>
  );
}

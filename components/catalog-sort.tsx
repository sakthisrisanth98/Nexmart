"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function CatalogSort({ value }: { value: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const changeSort = (sort: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (sort === "popularity") params.delete("sort");
    else params.set("sort", sort);
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <select
      value={value}
      onChange={(event) => changeSort(event.target.value)}
      aria-label="Sort products"
      className="border border-line bg-white px-3 py-2 text-sm outline-none focus:border-accent"
    >
      <option value="popularity">Sort by popularity</option>
      <option value="price">Sort by price</option>
      <option value="newest">Sort by newest</option>
      <option value="rating">Sort by rating</option>
    </select>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, ChevronRight, ShieldCheck, SlidersHorizontal, Truck, Undo2 } from "lucide-react";
import { categories, products } from "@/lib/data";
import { PageShell } from "@/components/page-shell";
import { ProductCard } from "@/components/product-card";
import { CatalogSort } from "@/components/catalog-sort";
import { productSearchScore } from "@/lib/search";

const searchSynonyms: Record<string, string[]> = {
  bra: ["bra", "bralette", "lingerie", "innerwear"],
  bralette: ["bra", "bralette", "lingerie", "innerwear"],
  innerwear: ["bra", "bralette", "lingerie", "innerwear"],
  lingerie: ["bra", "bralette", "lingerie", "innerwear"],
  women: ["women", "woman", "womens", "ladies", "female"],
  woman: ["women", "woman", "womens", "ladies", "female"],
  top: ["top", "tops", "shirt", "blouse", "tee", "tshirt"],
  tops: ["top", "tops", "shirt", "blouse", "tee", "tshirt"],
  dress: ["dress", "dresses", "gown", "frock", "anarkali"],
  dresses: ["dress", "dresses", "gown", "frock", "anarkali"],
  set: ["set", "sets", "coord", "outfit", "suit"],
  skirt: ["skirt", "skirts", "bottom", "bottoms"],
  phone: ["phone", "smartphone", "mobile"],
  mobile: ["phone", "smartphone", "mobile"],
  shoes: ["shoe", "shoes", "footwear", "sandal", "sandals", "sneaker", "sneakers"],
  bag: ["bag", "bags", "handbag", "backpack", "satchel", "purse"],
  kids: ["kid", "kids", "child", "children", "boys", "girls"],
  toy: ["toy", "toys", "play", "plush"]
};

const normalizeSearch = (value: string) =>
  value.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

function withinOneEdit(left: string, right: string) {
  if (Math.abs(left.length - right.length) > 1) return false;
  let edits = 0;
  for (let i = 0, j = 0; i < left.length && j < right.length;) {
    if (left[i] === right[j]) {
      i++;
      j++;
    } else if (++edits > 1) {
      return false;
    } else if (left.length > right.length) {
      i++;
    } else if (right.length > left.length) {
      j++;
    } else {
      i++;
      j++;
    }
  }
  return true;
}

function matchesNaturalSearch(product: (typeof products)[number], query: string) {
  const womensDepartments = [
    "Women", "Dress", "Gown", "Skirt", "Innerwear", "Bra", "Handbag",
    "Saree", "Traditional", "Jewelry", "Earrings", "Necklaces", "Rings",
    "Hair Accessories", "Women Footwear", "Women Outerwear"
  ];
  const inferredAudience = product.categoryId === "fashion" && womensDepartments.some((term) => product.subcategory.includes(term))
    ? "women woman womens ladies female"
    : "";
  const specificationText = Object.values(product.specifications ?? {}).join(" ");
  const corpus = normalizeSearch([
    product.name, product.brand, product.subcategory, product.description,
    product.categoryId, specificationText, ...(product.tags ?? []), inferredAudience
  ].join(" "));
  const corpusWords = corpus.split(" ");
  return normalizeSearch(query).split(" ").filter(Boolean).every((token) => {
    const alternatives = searchSynonyms[token] ?? [token];
    return alternatives.some((alternative) =>
      (alternative.length <= 3 ? corpusWords.includes(alternative) : corpus.includes(alternative)) ||
      (alternative.length >= 4 && corpusWords.some((word) => withinOneEdit(alternative, word)))
    );
  });
}

export default async function ProductsPage({
  searchParams
}: {
  searchParams?: Promise<{ category?: string; search?: string; subcategory?: string; sort?: string; page?: string; min?: string; max?: string; rating?: string; brand?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const category = categories.find((entry) => entry.slug === resolvedSearchParams?.category || entry.id === resolvedSearchParams?.category);
  const query = resolvedSearchParams?.search;
  const requestedSubcategory = resolvedSearchParams?.subcategory;
  const minPrice = Number(resolvedSearchParams?.min ?? "0") || 0;
  const maxPrice = Number(resolvedSearchParams?.max ?? "0") || Number.POSITIVE_INFINITY;
  const minimumRating = Number(resolvedSearchParams?.rating ?? "0") || 0;
  const selectedBrand = resolvedSearchParams?.brand;
  const categoryMatches = products.filter((product) => {
    const isWomensFashion = category?.id === "women";
    const matchesCategory = category
      ? isWomensFashion
        ? product.categoryId === "fashion" && (
            product.subcategory.startsWith("Women") ||
            product.subcategory === "Women Apparel" ||
            product.subcategory === "Dresses & Gowns" ||
            product.subcategory === "Skirts & Bottoms" ||
            product.subcategory === "Co-ord & Full Sets" ||
            product.subcategory === "Innerwear & Bras" ||
            product.subcategory === "Innerwear" ||
            product.subcategory === "Bags and Accessories" ||
            product.subcategory === "Handbags" ||
            product.subcategory === "Footwear"
          )
        : product.categoryId === category.id
      : true;
    const matchesQuery = query ? productSearchScore(product, query) > 0 : true;
    const matchesPrice = product.discountPrice >= minPrice && product.discountPrice <= maxPrice;
    const matchesRating = product.rating >= minimumRating;
    const matchesBrand = selectedBrand ? product.brand === selectedBrand : true;
    return matchesCategory && matchesQuery && matchesPrice && matchesRating && matchesBrand;
  });
  const availableSubcategories = [...new Set(categoryMatches.map((product) => product.subcategory))];
  const selectedSubcategory = requestedSubcategory && availableSubcategories.includes(requestedSubcategory)
    ? requestedSubcategory
    : undefined;
  const filtered = selectedSubcategory
    ? categoryMatches.filter((product) => product.subcategory === selectedSubcategory)
    : categoryMatches;
  const sort = resolvedSearchParams?.sort ?? "popularity";
  const sorted = [...filtered].sort((a, b) => {
    if (sort === "price") return a.discountPrice - b.discountPrice;
    if (sort === "newest") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    if (sort === "rating") return b.rating - a.rating;
    if (query) return productSearchScore(b, query) - productSearchScore(a, query) || b.reviewCount - a.reviewCount;
    return b.reviewCount - a.reviewCount;
  });
  const pageSize = 48;
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(totalPages, Math.max(1, Number(resolvedSearchParams?.page ?? "1") || 1));
  const visibleProducts = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const pageHref = (page: number) => {
    const params = new URLSearchParams();
    if (category?.slug) params.set("category", category.slug);
    if (resolvedSearchParams?.search) params.set("search", resolvedSearchParams.search);
    if (selectedSubcategory) params.set("subcategory", selectedSubcategory);
    if (sort !== "popularity") params.set("sort", sort);
    if (resolvedSearchParams?.min) params.set("min", resolvedSearchParams.min);
    if (resolvedSearchParams?.max) params.set("max", resolvedSearchParams.max);
    if (resolvedSearchParams?.rating) params.set("rating", resolvedSearchParams.rating);
    if (selectedBrand) params.set("brand", selectedBrand);
    if (page > 1) params.set("page", page.toString());
    return `/products?${params.toString()}`;
  };
  const filterHref = (changes: Record<string, string | undefined>) => {
    const params = new URLSearchParams();
    if (category?.slug) params.set("category", category.slug);
    if (query) params.set("search", query);
    if (selectedSubcategory) params.set("subcategory", selectedSubcategory);
    if (sort !== "popularity") params.set("sort", sort);
    for (const [key, value] of Object.entries({
      min: resolvedSearchParams?.min,
      max: resolvedSearchParams?.max,
      rating: resolvedSearchParams?.rating,
      brand: selectedBrand,
      ...changes
    })) {
      if (value) params.set(key, value);
    }
    return `/products?${params.toString()}`;
  };
  const bannerMap: Record<string, string> = {
    electronics: "/marketplace-assets/category-banners/category-electronics.webp",
    fashion: "/marketplace-assets/category-banners/category-fashion.webp",
    women: "/marketplace-assets/category-banners/category-fashion-clean.webp",
    home: "/marketplace-assets/hero/hero-home-uploaded.webp",
    "baby-kids": "/marketplace-assets/category-banners/category-baby-kids.webp",
    automotive: "/marketplace-assets/category-banners/category-automotive.webp",
    grocery: "/marketplace-assets/category-banners/category-grocery.webp",
    furniture: "/marketplace-assets/category-banners/category-furniture.webp",
    kitchen: "/marketplace-assets/category-banners/category-home-kitchen.webp",
    beauty: "/marketplace-assets/category-banners/category-beauty-pink.webp",
    books: "/marketplace-assets/category-banners/category-books.webp",
    sports: "/marketplace-assets/category-banners/category-sports.webp",
    toys: "/marketplace-assets/category-banners/category-toys.webp",
    pets: "/marketplace-assets/category-banners/category-pet-supplies.webp",
    office: "/marketplace-assets/category-banners/category-office-supplies-clean.webp"
  };
  const brands = [...new Set(filtered.map((product) => product.brand))].slice(0, 8);
  const fashionDepartmentOrder = [
    "Dresses & Gowns", "Midi Dresses", "Maxi Dresses", "Mini Dresses", "Evening Gowns",
    "Women Tops", "Skirts & Bottoms", "Skirts", "Co-ord & Full Sets", "Co-ord Sets",
    "Innerwear & Bras", "Innerwear", "Women Outerwear", "Handbags", "Women Footwear",
    "Men Shirts", "Men T-Shirts", "Men Pants", "Men Outerwear", "Kids Fashion Sets",
    "Girls Fashion", "Boys Shirts", "Boys Pants"
  ];
  const subcategories = category?.id === "fashion" || category?.id === "women"
    ? [
        ...fashionDepartmentOrder.filter((subcategory) => availableSubcategories.includes(subcategory)),
        ...availableSubcategories.filter((subcategory) => !fashionDepartmentOrder.includes(subcategory))
      ]
    : availableSubcategories;

  return (
    <PageShell>
      <main className="bg-[#f4f6f7] pb-12">
        <div className="container-shell py-4">
          <div className="mb-3 flex items-center gap-1 text-xs text-sumi"><Link href="/">Home</Link><ChevronRight className="h-3 w-3" /><span>{category?.name ?? "All products"}</span></div>
          <div className={`${query ? "hidden" : "grid"} items-stretch overflow-hidden border border-line bg-white md:grid-cols-[minmax(300px,44%)_1fr]`}>
            <div className="relative aspect-[5/4] w-full overflow-hidden bg-mist">
              <Image
                src={bannerMap[category?.id ?? ""] ?? "/marketplace-assets/category-banners/category-overview.webp"}
                alt={`${category?.name ?? "Nexmart"} marketplace`}
                fill
                priority
                sizes="(max-width: 767px) 100vw, 44vw"
                className="object-fill"
              />
            </div>
            <div className="flex flex-col justify-center p-5 sm:p-6 md:p-10">
              <p className="text-xs font-black uppercase text-accent">Nexmart department</p>
              <h1 className="mt-2 text-2xl font-black sm:text-3xl md:text-4xl">{category?.name ?? "All products"}</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-sumi">{category?.description ?? "Explore trusted products from verified marketplace sellers."}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {subcategories.slice(0, 8).map((subcategory) => (
                  <Link key={subcategory} href={`/products?category=${category?.slug ?? ""}&subcategory=${encodeURIComponent(subcategory)}`} className="inline-flex items-center gap-1 border border-line bg-white px-3 py-2 text-xs font-bold hover:border-accent hover:text-accent">
                    {subcategory}<ArrowRight className="h-3 w-3" />
                  </Link>
                ))}
              </div>
              <div className="mt-6 grid gap-3 text-xs font-bold text-sumi sm:grid-cols-3">
                <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-accent" /> Secure checkout</span>
                <span className="flex items-center gap-2"><Truck className="h-4 w-4 text-accent" /> Tracked delivery</span>
                <span className="flex items-center gap-2"><Undo2 className="h-4 w-4 text-accent" /> Easy returns</span>
              </div>
            </div>
          </div>
        </div>
        <div className="container-shell py-6">
        <div className={`${query ? "hidden" : "flex"} thin-scrollbar mobile-edge-scroll mb-6 gap-2 overflow-x-auto border-y border-line bg-white p-3`}>
          {subcategories.map((subcategory) => (
            <Link key={subcategory} href={`/products?category=${category?.slug ?? ""}&subcategory=${encodeURIComponent(subcategory)}`} className={`shrink-0 border px-4 py-2 text-xs font-black ${selectedSubcategory === subcategory ? "border-accent bg-accent text-white" : "border-line text-sumi hover:border-accent hover:text-accent"}`}>
              {subcategory}
            </Link>
          ))}
        </div>
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-accent">Product catalog</p>
            <h1 className="mt-2 text-3xl font-black">{query ? `Search results for "${query}"` : category?.name ?? "All products"}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-sumi">
              Compare verified sellers, delivery estimates, ratings, offers, and detailed product information.
            </p>
          </div>
          <a href="#filters" className="hidden h-11 items-center gap-2 border border-line bg-white px-4 text-sm font-black lg:inline-flex">
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </a>
        </div>
        <div className="grid items-start gap-6 lg:grid-cols-[260px_1fr] lg:gap-8">
          <aside id="filters" className="thin-scrollbar hidden border border-line bg-white p-4 sm:p-5 lg:sticky lg:top-[190px] lg:block lg:max-h-[calc(100vh-210px)] lg:overflow-y-auto">
            <div className="border-b border-line pb-4"><p className="font-black">Delivery & trust</p><p className="mt-3 flex items-center gap-2 text-xs text-sumi"><Truck className="h-4 w-4 text-accent" /> Fast tracked delivery</p><p className="mt-2 flex items-center gap-2 text-xs text-sumi"><BadgeCheck className="h-4 w-4 text-accent" /> Verified marketplace sellers</p></div>
            <div className="border-b border-line py-4"><p className="font-black">Price</p>{[
              ["Under $50", undefined, "50"], ["$50 to $150", "50", "150"], ["$150 to $500", "150", "500"], ["$500 and above", "500", undefined]
            ].map(([label, min, max]) => <Link key={label} href={filterHref({ min, max })} className="mt-3 flex items-center gap-2 text-sm text-sumi hover:text-accent"><span className="h-4 w-4 border border-line bg-white" /> {label}</Link>)}</div>
            <div className="border-b border-line py-4"><p className="font-black">Customer rating</p>{[["4 stars & above", "4"], ["3 stars & above", "3"]].map(([label, value]) => <Link key={label} href={filterHref({ rating: value })} className="mt-3 flex items-center gap-2 text-sm text-sumi hover:text-accent"><span className="h-4 w-4 border border-line bg-white" /> {label}</Link>)}</div>
            <div className="py-4"><p className="font-black">Popular brands</p>{brands.map((item) => <Link key={item} href={filterHref({ brand: selectedBrand === item ? undefined : item })} className={`mt-3 flex items-center gap-2 text-sm hover:text-accent ${selectedBrand === item ? "font-black text-accent" : "text-sumi"}`}><span className="h-4 w-4 border border-line bg-white" /> {item}</Link>)}</div>
          </aside>
          <section className="min-w-0">
            <div className="mb-4 flex flex-col gap-3 border border-line bg-white px-4 py-3 text-sm min-[480px]:flex-row min-[480px]:items-center min-[480px]:justify-between">
              <span className="font-bold">Showing {visibleProducts.length} of {sorted.length} products</span>
              <CatalogSort value={sort} />
            </div>
            <div className="product-grid">
              {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
            {!visibleProducts.length && (
              <div className="border border-line bg-white px-6 py-14 text-center">
                <h2 className="text-xl font-black">No exact matches yet</h2>
                <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-sumi">Try a broader product name, remove a subcategory filter, or explore the complete marketplace catalog.</p>
                <Link href={category ? `/products?category=${category.slug}` : "/products"} className="mt-5 inline-flex h-11 items-center bg-ink px-5 text-sm font-black text-white hover:bg-accent">Browse available products</Link>
              </div>
            )}
            {totalPages > 1 && (
              <nav aria-label="Catalog pagination" className="mt-7 flex items-center justify-center gap-3">
                <Link href={pageHref(Math.max(1, currentPage - 1))} aria-disabled={currentPage === 1} className={`border border-line bg-white px-4 py-2 text-sm font-black ${currentPage === 1 ? "pointer-events-none text-slate-300" : "hover:border-accent hover:text-accent"}`}>Previous</Link>
                <span className="text-sm font-bold text-sumi">Page {currentPage} of {totalPages}</span>
                <Link href={pageHref(Math.min(totalPages, currentPage + 1))} aria-disabled={currentPage === totalPages} className={`border border-line bg-white px-4 py-2 text-sm font-black ${currentPage === totalPages ? "pointer-events-none text-slate-300" : "hover:border-accent hover:text-accent"}`}>Next</Link>
              </nav>
            )}
          </section>
        </div>
        </div>
      </main>
    </PageShell>
  );
}

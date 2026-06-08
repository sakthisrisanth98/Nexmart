import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, Box, ChevronRight, CreditCard, ShieldCheck, Star, Truck, Undo2 } from "lucide-react";
import { formatMoney, getCategory, getProduct, getSeller, products } from "@/lib/data";
import { PageShell } from "@/components/page-shell";
import { ProductActions } from "@/components/product-actions";
import { ProductCard } from "@/components/product-card";
import { ProductGallery } from "@/components/product-gallery";
import { ReviewSection } from "@/components/review-section";

export function generateStaticParams() {
  return products.slice(0, 80).map((product) => ({ slug: product.slug }));
}

type CatalogProduct = (typeof products)[number];

function productAudience(product: CatalogProduct) {
  const value = `${product.name} ${product.subcategory}`.toLowerCase();
  if (value.includes("women") || value.includes("woman")) return "women";
  if (value.includes("girls") || value.includes("girl")) return "girls";
  if (value.includes("boys") || value.includes("boy")) return "boys";
  if (value.includes("kids") || value.includes("kid")) return "kids";
  if (value.includes("men") || value.includes("man")) return "men";
  return product.categoryId;
}

function productKind(product: CatalogProduct) {
  const value = `${product.name} ${product.subcategory}`.toLowerCase();
  if (value.includes("bra") || value.includes("innerwear") || value.includes("lingerie")) return "innerwear";
  if (value.includes("co-ord") || value.includes("coord") || value.includes("full set") || value.includes("outfit")) return "set";
  if (value.includes("dress") || value.includes("gown")) return "dress";
  if (value.includes("top") || value.includes("shirt") || value.includes("blouse") || value.includes("cardigan")) return "top";
  if (value.includes("pant") || value.includes("trouser") || value.includes("jean") || value.includes("skirt")) return "bottom";
  if (value.includes("shoe") || value.includes("sandal") || value.includes("flat") || value.includes("boot")) return "footwear";
  if (value.includes("bag") || value.includes("backpack") || value.includes("wallet")) return "bag";
  return product.subcategory.toLowerCase();
}

function relatedProducts(product: CatalogProduct, offset: number, count: number, broaden = false) {
  const audience = productAudience(product);
  const kind = productKind(product);
  const candidates = products.filter((entry) => entry.id !== product.id);
  const exact = candidates.filter((entry) => entry.categoryId === product.categoryId && productAudience(entry) === audience && productKind(entry) === kind);
  const sameAudience = candidates.filter((entry) => entry.categoryId === product.categoryId && productAudience(entry) === audience && productKind(entry) !== kind);
  const sameSubcategory = candidates.filter((entry) => entry.categoryId === product.categoryId && entry.subcategory === product.subcategory && productAudience(entry) !== audience);
  const sameCategory = candidates.filter((entry) => entry.categoryId === product.categoryId && productAudience(entry) !== audience && entry.subcategory !== product.subcategory);
  const ordered = broaden ? [...exact, ...sameAudience, ...sameSubcategory, ...sameCategory, ...candidates] : [...exact, ...sameAudience];
  const pool = ordered.filter((entry, index, list) => list.findIndex((item) => item.id === entry.id) === index);
  if (!pool.length) return candidates.slice(offset, offset + count);
  const start = offset % pool.length;
  return [...pool.slice(start), ...pool.slice(0, start)].slice(0, count);
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const seller = getSeller(product.sellerId);
  const category = getCategory(product.categoryId);
  const productPosition = products.findIndex((entry) => entry.id === product.id);
  const frequentlyBought = relatedProducts(product, productPosition + 3, 6);
  const similar = relatedProducts(product, productPosition + 11, 15);
  const recommended = relatedProducts(product, productPosition + 29, 15, true);

  return (
    <PageShell>
      <main className="container-shell pb-24 pt-5 sm:py-8">
        <nav className="thin-scrollbar mb-5 flex items-center gap-2 overflow-x-auto whitespace-nowrap text-xs text-slate-500 sm:mb-6 sm:text-sm">
          <Link href="/">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href={`/products?category=${category?.slug ?? ""}`}>{category?.name ?? "Products"}</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="line-clamp-1 text-ink">{product.name}</span>
        </nav>
        <section className="grid gap-6 lg:grid-cols-[0.92fr_1fr] lg:gap-10">
          <ProductGallery images={product.images} name={product.name} />
          <div>
            <p className="text-sm font-black uppercase tracking-wide text-accent">{product.brand}</p>
            <h1 className="mt-2 text-2xl font-black leading-tight sm:text-3xl md:text-4xl">{product.name}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 font-black text-gold">
                <Star className="h-4 w-4 fill-gold" />
                {product.rating}
              </span>
              <a href="#reviews" className="font-bold text-accent hover:underline">{product.reviewCount.toLocaleString()} verified reviews</a>
              <span className="text-slate-300">|</span>
              <span className="font-bold text-accent">{product.stockQuantity > 0 ? "In stock" : "Out of stock"}</span>
            </div>
            <div className="mt-6 rounded-md border border-line bg-mist p-5">
              <div className="flex flex-wrap items-end gap-3">
                <span className="text-4xl font-black">{formatMoney(product.discountPrice)}</span>
                <span className="text-lg text-slate-400 line-through">{formatMoney(product.price)}</span>
                <span className="rounded-full bg-white px-3 py-1 text-sm font-black text-vermilion">
                  Save {formatMoney(product.price - product.discountPrice)}
                </span>
              </div>
              <p className="mt-2 text-sm text-sumi">Inclusive tax estimate shown during checkout. Secure payment verification enabled.</p>
            </div>
            <div className="mt-6">
              <ProductActions product={product} />
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-md border border-line p-4 text-sm"><Truck className="mb-2 h-5 w-5 text-accent" /><b>Delivery</b><p className="mt-1 text-sumi">2-5 business days with tracking</p></div>
              <div className="rounded-md border border-line p-4 text-sm"><Undo2 className="mb-2 h-5 w-5 text-accent" /><b>Returns</b><p className="mt-1 text-sumi">{product.returnEligible ? "Eligible under policy" : "Not return eligible"}</p></div>
              <div className="rounded-md border border-line p-4 text-sm"><ShieldCheck className="mb-2 h-5 w-5 text-accent" /><b>Warranty</b><p className="mt-1 text-sumi">{product.warranty}</p></div>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-y border-line py-4 text-xs font-bold text-sumi">
              <span className="flex items-center gap-2"><CreditCard className="h-4 w-4 text-accent" /> Secure payment protection</span>
              <span className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-accent" /> Verified marketplace seller</span>
              <span className="flex items-center gap-2"><Truck className="h-4 w-4 text-accent" /> Tracked delivery updates</span>
            </div>
          </div>
        </section>

        <section className="mt-12 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <div className="rounded-md border border-line p-6">
              <h2 className="text-xl font-black">Product description</h2>
              <p className="mt-3 leading-7 text-sumi">{product.description}</p>
            </div>
            <div className="rounded-md border border-line p-6">
              <h2 className="text-xl font-black">Specifications</h2>
              <div className="mt-4 divide-y divide-line">
                <div className="grid gap-2 py-3 text-sm sm:grid-cols-[220px_1fr]"><span className="font-black">Product ID</span><span className="text-sumi">{product.id}</span></div>
                <div className="grid gap-2 py-3 text-sm sm:grid-cols-[220px_1fr]"><span className="font-black">SKU</span><span className="text-sumi">{product.sku}</span></div>
                <div className="grid gap-2 py-3 text-sm sm:grid-cols-[220px_1fr]"><span className="font-black">Category</span><span className="text-sumi">{category?.name} · {product.subcategory}</span></div>
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="grid gap-2 py-3 text-sm sm:grid-cols-[220px_1fr]">
                    <span className="font-black">{key}</span>
                    <span className="text-sumi">{value}</span>
                  </div>
                ))}
                <div className="grid gap-2 py-3 text-sm sm:grid-cols-[220px_1fr]"><span className="font-black">Weight</span><span className="text-sumi">{product.weight}</span></div>
                <div className="grid gap-2 py-3 text-sm sm:grid-cols-[220px_1fr]"><span className="font-black">Dimensions</span><span className="text-sumi">{product.dimensions}</span></div>
              </div>
            </div>
            <ReviewSection product={product} />
          </div>
          <aside className="h-fit rounded-md border border-line p-6">
            <div className="flex items-start gap-3">
              <Box className="h-6 w-6 text-accent" />
              <div>
                <h2 className="font-black">Seller information</h2>
                <p className="mt-2 font-bold">{seller?.name}</p>
                <p className="text-sm text-sumi">{seller?.location}</p>
              </div>
            </div>
            <div className="mt-5 grid gap-3 text-sm">
              <p className="flex items-center justify-between"><span>Rating</span><b>{seller?.rating}</b></p>
              <p className="flex items-center justify-between"><span>Total sales</span><b>{seller?.sales.toLocaleString()}</b></p>
              <p className="flex items-center justify-between"><span>Response rate</span><b>{seller?.responseRate}</b></p>
              <p className="flex items-center justify-between"><span>Verification</span><b className="inline-flex items-center gap-1 text-accent"><BadgeCheck className="h-4 w-4" /> Verified</b></p>
            </div>
            <Link href={`/seller-store/${seller?.slug ?? ""}`} className="mt-5 flex h-11 items-center justify-center border border-ink text-sm font-black hover:bg-ink hover:text-white">Visit seller storefront</Link>
          </aside>
        </section>

        <section className="mt-10 border border-line bg-mist p-4 sm:mt-12 sm:p-5 md:p-7">
          <div className="mb-5 flex items-end justify-between gap-4"><div><p className="text-xs font-black uppercase text-accent">Complete the purchase</p><h2 className="mt-1 text-2xl font-black">Frequently considered together</h2></div><span className="text-xs font-bold text-sumi">Matched by category and product use</span></div>
          <div className="product-rail thin-scrollbar">{frequentlyBought.map((entry) => <ProductCard key={entry.id} product={entry} />)}</div>
        </section>

        <section className="mt-12">
          <h2 className="mb-5 text-2xl font-black">Similar products</h2>
          <div className="detail-product-grid">
            {(similar.length ? similar : products.slice(0, 15)).map((entry) => <ProductCard key={entry.id} product={entry} />)}
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div><p className="text-xs font-black uppercase text-accent">More from this department</p><h2 className="mt-1 text-2xl font-black">Recommended marketplace picks</h2></div>
            <Link href={`/products?category=${category?.slug ?? ""}`} className="text-xs font-black text-accent">View all products</Link>
          </div>
          <div className="detail-product-grid">
            {recommended.map((entry) => <ProductCard key={entry.id} product={entry} />)}
          </div>
        </section>
      </main>
    </PageShell>
  );
}

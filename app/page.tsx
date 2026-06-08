import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock3, Headphones, ShieldCheck, Sparkles, Truck, Undo2 } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { ProductCard } from "@/components/product-card";
import { HeroCarousel } from "@/components/hero-carousel";
import { products, sellers } from "@/lib/data";

const categoryVisuals = [
  ["electronics", "Electronics", "/marketplace-assets/category-banners/category-electronics-clean.webp"],
  ["fashion", "Fashion", "/marketplace-assets/category-banners/category-fashion-clean.webp"],
  ["baby-kids", "Baby & Kids", "/marketplace-assets/category-banners/category-baby-kids.webp"],
  ["automotive", "Cars & Bikes", "/marketplace-assets/category-banners/category-automotive.webp"],
  ["office-supplies", "Office Supplies", "/marketplace-assets/category-banners/category-office-supplies-clean.webp"],
  ["pet-supplies", "Pet Supplies", "/marketplace-assets/category-banners/category-pet-supplies.webp"],
  ["home-living", "Home & Living", "/marketplace-assets/category-banners/category-home-kitchen.webp"],
  ["grocery", "Grocery", "/marketplace-assets/category-banners/category-grocery-clean.webp"],
  ["beauty", "Beauty", "/marketplace-assets/category-banners/category-beauty-clean.webp"],
  ["sports", "Sports", "/marketplace-assets/category-banners/category-sports.webp"]
] as const;

const dealBanners = [
  ["/marketplace-assets/deal-banners/deal-mega-sale.webp", "Mega sale", 1718, 916],
  ["/marketplace-assets/deal-banners/deal-electronics-blast.webp", "Electronics offers", 1693, 929],
  ["/marketplace-assets/deal-banners/deal-fashion-festival.webp", "Fashion festival", 1693, 929],
  ["/marketplace-assets/deal-banners/deal-cashback.webp", "Cashback offers", 1569, 1003]
] as const;

const marketplaceBanners = [
  ["/marketplace-assets/brand-showcase/top-brands-uploaded.webp", "Top brands on Nexmart", "/products", 1536, 1024],
  ["/marketplace-assets/seller-showcase/official-store.webp", "Official stores on Nexmart", "/seller", 1536, 1024],
  ["/marketplace-assets/trust/shop-confidence-secure-payments.webp", "Trusted marketplace benefits", "/products", 1774, 887]
] as const;

function diverseProducts(source: typeof products, count: number) {
  const categoryOrder = ["electronics", "fashion", "beauty", "home", "furniture", "kitchen", "grocery", "books", "sports", "toys", "baby-kids", "automotive", "office", "pets", "luxury"];
  const chosen = categoryOrder
    .map((categoryId) => source.find((product) => product.categoryId === categoryId))
    .filter((product): product is (typeof products)[number] => Boolean(product));
  return [...chosen, ...source.filter((product) => !chosen.some((item) => item.id === product.id))].slice(0, count);
}

function pickByNames(names: string[]) {
  return names
    .map((name) => products.find((product) => product.name === name))
    .filter((product): product is (typeof products)[number] => Boolean(product));
}

function ProductRail({ title, eyebrow, items, href = "/products" }: { title: string; eyebrow: string; items: typeof products; href?: string }) {
  return (
    <section className="container-shell market-section">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-black uppercase text-accent">{eyebrow}</p>
          <h2 className="mt-1 text-xl font-black text-ink md:text-2xl">{title}</h2>
        </div>
        <Link href={href} className="flex shrink-0 items-center gap-1 text-xs font-black text-accent hover:text-ink">
          View all <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="product-rail thin-scrollbar">
        {items.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}

function ProductGridSection({ title, eyebrow, items, href = "/products" }: { title: string; eyebrow: string; items: typeof products; href?: string }) {
  return (
    <section className="container-shell market-section">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-black uppercase text-accent">{eyebrow}</p>
          <h2 className="mt-1 text-xl font-black text-ink md:text-2xl">{title}</h2>
        </div>
        <Link href={href} className="flex shrink-0 items-center gap-1 text-xs font-black text-accent hover:text-ink">
          View all <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="homepage-product-grid">
        {items.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}

function DepartmentSpotlight({ title, copy, image, href }: { title: string; copy: string; image: string; href: string }) {
  return (
    <section className="border-y border-line bg-white">
      <div className="container-shell py-7">
        <div className="grid items-stretch overflow-hidden border border-line bg-gradient-to-r from-white via-white to-[#eef7f5] shadow-sm md:grid-cols-[minmax(360px,44%)_1fr]">
          <Link href={href} className="relative aspect-[5/4] w-full overflow-hidden bg-white">
            <Image src={image} alt={`${title} marketplace`} fill sizes="(max-width: 767px) 100vw, 44vw" className="object-fill" />
          </Link>
          <div className="flex flex-col justify-center p-6 md:p-8">
            <p className="text-[11px] font-black uppercase text-accent">Featured department</p>
            <h2 className="mt-1 text-3xl font-black text-ink">{title}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-sumi">{copy}</p>
            <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-black text-sumi">
              <span className="border border-line bg-white px-3 py-2">Verified sellers</span>
              <span className="border border-line bg-white px-3 py-2">Tracked delivery</span>
              <span className="border border-line bg-white px-3 py-2">Easy returns</span>
            </div>
            <Link href={href} className="mt-6 inline-flex h-11 w-fit items-center justify-center gap-2 bg-ink px-5 text-xs font-black text-white hover:bg-accent">
              Shop department <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const pick = (categoryId: string, count = 8) => products.filter((product) => product.categoryId === categoryId).slice(0, count);
  const visualScore = (product: (typeof products)[number]) => {
    const text = `${product.name} ${product.subcategory}`.toLowerCase();
    const preferredCategories = ["electronics", "fashion", "toys", "beauty", "automotive", "baby-kids", "pets"];
    const preferredProducts = ["iphone", "phone", "laptop", "dress", "gown", "handbag", "toy", "plush", "motorcycle", "makeup", "stroller"];
    const quietProducts = ["towel", "tissue", "book", "bowl", "strip", "cable"];
    return (preferredCategories.includes(product.categoryId) ? 20 : 0)
      + preferredProducts.reduce((score, term) => score + (text.includes(term) ? 12 : 0), 0)
      - quietProducts.reduce((score, term) => score + (text.includes(term) ? 20 : 0), 0)
      + product.rating * 2;
  };
  const visuallyStrong = [...products].sort((a, b) => visualScore(b) - visualScore(a));
  const deals = [
    ...pickByNames([
      "Apple AirPods Pro 2nd Generation",
      "Sky Blue Puff Sleeve Midi Dress",
      "Rose Gold Makeup Brush and Face Palette Set",
      "Black Nonstick Cookware Set",
      "Lay's Classic Potato Chips",
      "Badminton Racket Set with Carry Bag",
      "Brown Teddy Bear Plush Toy",
      "Black Street Sport Motorcycle",
      "Apple iPhone 16 Pro (Black Titanium, 256GB)",
      "Samsung Galaxy Book4 Pro 14-inch Laptop"
    ]),
    ...visuallyStrong.filter((product) => product.discountPrice < product.price * 0.9)
  ].filter((product, index, list) => list.findIndex((entry) => entry.id === product.id) === index).slice(0, 10);
  const newest = [
    ...pickByNames([
      "Apple iPhone 16 Pro (Black Titanium, 256GB)",
      "Samsung Galaxy Book4 Pro 14-inch Laptop",
      "Sky Blue Puff Sleeve Midi Dress",
      "Taupe Structured Top Handle Satchel",
      "Rose Gold Makeup Brush and Face Palette Set",
      "Black Street Sport Motorcycle",
      "Baby Food Maker",
      "Badminton Racket Set with Carry Bag",
      "Black Nonstick Cookware Set",
      "Apple AirPods Pro 2nd Generation"
    ]),
    ...visuallyStrong
  ].filter((product, index, list) => list.findIndex((entry) => entry.id === product.id) === index).slice(0, 10);
  const bestSellers = [...products].sort((a, b) => (visualScore(b) + b.reviewCount / 100) - (visualScore(a) + a.reviewCount / 100)).slice(0, 10);
  const exploreMore = [
    ...deals,
    ...newest,
    ...bestSellers,
    ...pick("electronics", 5),
    ...pick("beauty", 5),
    ...pick("home-living", 5)
  ].filter((product, index, list) => list.findIndex((entry) => entry.id === product.id) === index).slice(0, 20);
  const automotive = pick("automotive", 10);
  const kids = pick("baby-kids", 10);
  const pets = pick("pets", 10);
  const office = pick("office", 10);
  const fashionBy = (subcategories: string[]) => products.filter((product) => product.categoryId === "fashion" && subcategories.includes(product.subcategory)).slice(0, 10);
  const dresses = fashionBy(["Dresses & Gowns", "Midi Dresses", "Maxi Dresses", "Mini Dresses", "Evening Gowns", "Blazer Dresses", "Slip Dresses", "Anarkali Gowns", "Cheongsam Dresses", "Traditional Wear"]).slice(0, 10);
  const skirts = fashionBy(["Skirts & Bottoms", "Skirts", "Skirt Outfits"]).slice(0, 10);
  const fullSets = fashionBy(["Co-ord & Full Sets", "Co-ord Sets", "Casual Outfits", "Activewear Sets", "Loungewear Sets", "Formal Suits"]).slice(0, 10);
  const innerwear = fashionBy(["Innerwear & Bras", "Innerwear"]).slice(0, 10);
  const bagsAndBottles = [...fashionBy(["Handbags", "Kids Bags and Bottles", "Wallets"]), ...products.filter((product) => product.categoryId === "fashion" && product.subcategory === "Bags and Accessories")].slice(0, 10);
  const shirtsAndTops = [...fashionBy(["Women Tops", "Men Shirts", "Men T-Shirts", "Boys Shirts"]), ...products.filter((product) => product.categoryId === "fashion" && ["Men Apparel", "Kids Fashion"].includes(product.subcategory))].slice(0, 10);
  const footwear = [...fashionBy(["Women Footwear", "Men Footwear"]), ...products.filter((product) => product.categoryId === "fashion" && product.subcategory === "Footwear")].slice(0, 10);
  const fashionCollection = [...dresses, ...skirts, ...fullSets, ...innerwear, ...bagsAndBottles, ...shirtsAndTops, ...footwear]
    .filter((product, index, list) => list.findIndex((entry) => entry.id === product.id) === index)
    .slice(0, 15);
  const petCollection = products.filter((product) => product.categoryId === "pets").slice(10, 25);
  const officeCollection = products.filter((product) => product.categoryId === "office").slice(10, 25);

  return (
    <PageShell>
      <main className="bg-[#f4f6f7]">
        <section className="bg-white py-4">
          <div className="container-shell"><HeroCarousel /></div>
        </section>

        <section className="border-y border-line bg-white">
          <div className="container-shell grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
            {[
              [ShieldCheck, "Buyer protection", "Secure payments"],
              [Truck, "Fast delivery", "Tracked orders"],
              [Undo2, "Easy returns", "Clear refund status"],
              [Headphones, "Customer support", "Help when needed"]
            ].map(([Icon, title, detail]) => {
              const TrustIcon = Icon as typeof ShieldCheck;
              return <div key={title as string} className="flex min-w-0 items-center gap-2 bg-white px-3 py-4 sm:gap-3 sm:px-4"><TrustIcon className="h-5 w-5 shrink-0 text-accent sm:h-6 sm:w-6" /><div className="min-w-0"><p className="text-[11px] font-black sm:text-xs">{title as string}</p><p className="text-[10px] text-sumi sm:text-[11px]">{detail as string}</p></div></div>;
            })}
          </div>
        </section>

        <section className="container-shell market-section">
          <div className="mb-4 flex items-center justify-between">
            <div><p className="text-[11px] font-black uppercase text-accent">Explore Nexmart</p><h2 className="mt-1 text-xl font-black md:text-2xl">Shop every department</h2></div>
            <Link href="/products" className="text-xs font-black text-accent">All categories</Link>
          </div>
          <div className="mobile-edge-scroll thin-scrollbar flex gap-3 overflow-x-auto pb-1 sm:grid sm:grid-cols-4 sm:overflow-visible lg:grid-cols-5 xl:grid-cols-10">
            {categoryVisuals.map(([slug, title, image]) => (
              <Link key={slug} href={`/products?category=${slug}`} className="group w-[150px] shrink-0 border border-line bg-white p-2 text-center hover:border-accent hover:shadow-soft sm:w-auto">
                <div className="relative aspect-[5/4] overflow-hidden bg-mist"><Image src={image} alt={title} fill sizes="180px" className="object-fill transition duration-300 group-hover:scale-[1.02]" /></div>
                <p className="mt-2 text-xs font-black">{title}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="container-shell pb-5">
          <div className="grid gap-4 lg:grid-cols-2">
            {dealBanners.slice(0, 2).map(([image, alt, width, height]) => (
              <Link key={image} href="/products" className="group relative block aspect-[1.84/1] overflow-hidden border border-line bg-white shadow-sm">
                <Image src={image} alt={alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-fill transition duration-500 group-hover:scale-[1.01]" />
              </Link>
            ))}
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {dealBanners.slice(2).map(([image, alt, width, height]) => (
              <Link key={image} href="/products" className="group relative block aspect-[1.84/1] overflow-hidden border border-line bg-white shadow-sm">
                <Image src={image} alt={alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-fill transition duration-500 group-hover:scale-[1.01]" />
              </Link>
            ))}
          </div>
        </section>

        <ProductRail eyebrow="Ending soon" title="Today's strongest offers" items={deals} href="/products" />

        <section className="border-y border-line bg-white">
          <div className="container-shell grid gap-4 py-6 lg:grid-cols-[360px_1fr]">
            <Link href="/products?category=fashion" className="relative aspect-[5/4] overflow-hidden bg-mist lg:aspect-auto lg:min-h-[340px]"><Image src="/marketplace-assets/category-banners/category-fashion-clean.webp" alt="Nexmart fashion marketplace" fill sizes="360px" className="object-contain" /></Link>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { title: "Dresses & gowns", product: dresses[0], detail: "Midi, maxi, evening, and traditional styles" },
                { title: "Bags & bottles", product: bagsAndBottles[0], detail: "Handbags, wallets, school bags, and bottles" },
                { title: "Shirts & tops", product: shirtsAndTops[0], detail: "Men, women, and kids everyday fashion" },
                { title: "Footwear", product: footwear[0], detail: "Shoes and sandals for every occasion" }
              ].map(({ title, product, detail }) => product && (
                <Link key={title} href={`/products/${product.slug}`} className="grid grid-cols-[96px_1fr] items-center gap-3 border border-line bg-white p-3 hover:border-accent min-[480px]:grid-cols-[130px_1fr] min-[480px]:gap-4">
                  <div className="relative aspect-square bg-white"><Image src={product.images[0].url} alt={product.name} fill sizes="130px" className="object-contain" /></div>
                  <div><h3 className="font-black">{title}</h3><p className="mt-2 text-xs leading-5 text-sumi">{detail}</p><span className="mt-3 inline-flex items-center gap-1 text-xs font-black text-accent">Explore section <ArrowRight className="h-3.5 w-3.5" /></span></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <ProductGridSection eyebrow="Fashion marketplace" title="Fashion collections" items={fashionCollection} href="/products?category=fashion" />
        <ProductRail eyebrow="Women's fashion" title="Dresses and gowns" items={dresses} href="/products?category=fashion&subcategory=Dresses%20%26%20Gowns" />
        <ProductRail eyebrow="Complete looks" title="Co-ord and full sets" items={fullSets} href="/products?category=fashion" />
        <ProductRail eyebrow="Everyday styling" title="Tops, skirts, and bottoms" items={[...shirtsAndTops.slice(0, 5), ...skirts.slice(0, 5)]} href="/products?category=fashion" />
        <ProductRail eyebrow="Comfort collection" title="Innerwear and bras" items={innerwear} href="/products?category=fashion&subcategory=Innerwear%20%26%20Lingerie" />

        <DepartmentSpotlight title="Automotive" copy="Premium motorcycles, vehicle care, helmets, phone holders, and travel accessories with seller verification and clear compatibility guidance." image="/marketplace-assets/category-banners/category-automotive.webp" href="/products?category=automotive" />
        <ProductRail eyebrow="Latest collection" title="Cars, motorcycles, and accessories" items={automotive} href="/products?category=automotive" />

        <DepartmentSpotlight title="Baby & Kids" copy="Children's fashion, feeding products, nursery essentials, strollers, toys, and school-ready picks arranged for family shopping." image="/marketplace-assets/category-banners/category-baby-kids.webp" href="/products?category=baby-kids" />
        <ProductRail eyebrow="New for families" title="Baby and kids essentials" items={kids} href="/products?category=baby-kids" />

        <DepartmentSpotlight title="Pet Supplies" copy="Pet beds, grooming tools, feeding accessories, carriers, bowls, toys, and daily care products prepared from the newest uploaded product photos." image="/marketplace-assets/category-banners/category-pet-supplies.webp" href="/products?category=pet-supplies" />
        <ProductRail eyebrow="Fresh pet care" title="Pet supplies and accessories" items={pets} href="/products?category=pet-supplies" />
        <ProductGridSection eyebrow="Pet marketplace" title="More essentials for pets" items={petCollection} href="/products?category=pet-supplies" />

        <DepartmentSpotlight title="Office Supplies" copy="Work bags, stationery, calculators, notebooks, art tools, and desk essentials organized for school, office, and productivity shopping." image="/marketplace-assets/category-banners/category-office-supplies-clean.webp" href="/products?category=office-supplies" />
        <ProductRail eyebrow="Workspace ready" title="Office and study essentials" items={office} href="/products?category=office-supplies" />
        <ProductGridSection eyebrow="Office marketplace" title="More workspace essentials" items={officeCollection} href="/products?category=office-supplies" />

        <ProductRail eyebrow="Popular now" title="Best sellers across Nexmart" items={bestSellers} />

        <section className="container-shell market-section">
          <div className="mb-4">
            <p className="text-[11px] font-black uppercase text-accent">Shop with confidence</p>
            <h2 className="mt-1 text-xl font-black text-ink md:text-2xl">Brands, official stores, and marketplace protection</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {marketplaceBanners.map(([image, alt, href, width, height], index) => (
              <Link key={image} href={href} className={`group block overflow-hidden border border-line bg-white shadow-sm ${index === 2 ? "md:col-span-2" : ""}`}>
                <Image src={image} alt={alt} width={width} height={height} sizes={index === 2 ? "100vw" : "(max-width: 768px) 100vw, 50vw"} className="h-auto w-full transition duration-500 group-hover:scale-[1.01]" />
              </Link>
            ))}
          </div>
        </section>

        <ProductRail eyebrow="Just listed" title="New arrivals" items={newest} />
        <ProductGridSection eyebrow="Explore more" title="Recommended marketplace picks" items={exploreMore} />

        <section className="bg-ink py-10 text-white">
          <div className="container-shell grid items-center gap-6 lg:grid-cols-[1fr_1.2fr] lg:gap-8">
            <div>
              <p className="flex items-center gap-2 text-xs font-black uppercase text-teal-200"><Sparkles className="h-4 w-4" /> AI shopping assistant</p>
              <h2 className="mt-3 max-w-xl text-3xl font-black leading-tight">Describe what you need. Nexmart finds the right products faster.</h2>
              <form action="/products" className="mt-5 grid max-w-xl gap-2 sm:grid-cols-[1fr_auto]"><input name="search" className="h-12 min-w-0 bg-white px-4 text-sm text-ink outline-none" placeholder="Example: a programming laptop under $1,000" /><button type="submit" className="h-12 bg-accent px-5 text-sm font-black transition hover:bg-teal-500">Ask Nexmart</button></form>
            </div>
            <div className="relative min-h-[260px] overflow-hidden"><Image src="/marketplace-assets/ai-shopping/ai-shopping-assistant.webp" alt="Nexmart AI shopping assistant" fill sizes="700px" className="object-contain" /></div>
          </div>
        </section>

        <section className="container-shell py-7">
          <div className="mb-4 flex items-center gap-2"><BadgeCheck className="h-5 w-5 text-accent" /><h2 className="text-xl font-black">Verified marketplace sellers</h2></div>
          <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {sellers.map((seller) => <Link key={seller.id} href={`/seller-store/${seller.slug}`} className="bg-white p-5 hover:bg-mist"><p className="font-black">{seller.name}</p><p className="mt-2 text-xs text-sumi">{seller.location}</p><div className="mt-4 flex items-center justify-between text-xs font-bold"><span>{seller.rating} rating</span><span className="text-accent">{seller.sales.toLocaleString()} sales</span></div></Link>)}
          </div>
        </section>

        <section className="border-t border-line bg-white">
          <div className="container-shell py-5">
            <div className="grid overflow-hidden border border-line editorial-banner shadow-sm lg:grid-cols-[430px_1fr]">
              <div className="flex flex-col justify-center p-7 md:p-10">
                <p className="flex items-center gap-2 text-xs font-black uppercase text-accent"><Clock3 className="h-4 w-4" /> Travel marketplace</p>
                <h2 className="mt-2 text-3xl font-black leading-tight">Flights and travel deals, in one trusted account.</h2>
                <p className="mt-3 text-sm leading-6 text-sumi">Compare routes, choose flexible dates, and keep booking support, payment, and refund information in one clear flow.</p>
                <div className="mt-5 grid gap-2 text-xs font-bold text-sumi sm:grid-cols-2 lg:grid-cols-1">
                  <span className="border border-line bg-white px-3 py-2">Best-price route comparison</span>
                  <span className="border border-line bg-white px-3 py-2">Secure booking and clear refunds</span>
                  <span className="border border-line bg-white px-3 py-2">24/7 travel support workflow</span>
                </div>
                <Link href="/travel" className="mt-5 inline-flex w-fit items-center gap-2 bg-ink px-5 py-3 text-xs font-black text-white">Explore travel <ArrowRight className="h-4 w-4" /></Link>
              </div>
            <div className="flex items-center justify-center overflow-hidden bg-[#eaf4ff]">
                <Image
                  src="/marketplace-assets/travel/flight-booking-main.webp"
                  alt="Nexmart travel booking"
                  width={1536}
                  height={1024}
                  sizes="900px"
                  className="block h-auto w-full object-contain"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}

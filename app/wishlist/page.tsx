import { Heart } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { WishlistGrid } from "@/components/wishlist-grid";

export default function WishlistPage() {
  return (
    <PageShell>
      <main className="container-shell py-10">
        <div className="mb-8 flex items-center gap-3">
          <Heart className="h-8 w-8 text-accent" />
          <div>
            <h1 className="text-3xl font-black">Wishlist</h1>
            <p className="mt-1 text-sm text-sumi">Saved products for later purchase and price tracking.</p>
          </div>
        </div>
        <WishlistGrid />
      </main>
    </PageShell>
  );
}

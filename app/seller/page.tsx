import { BadgeCheck, Boxes, CloudUpload, DollarSign, PackageCheck, Star, TicketPercent, Truck } from "lucide-react";
import { DashboardChart } from "@/components/dashboard-chart";
import { PageShell } from "@/components/page-shell";
import { formatMoney, products } from "@/lib/data";

export default function SellerPage() {
  const sellerProducts = products.slice(0, 4);

  return (
    <PageShell>
      <main className="bg-mist py-10">
        <div className="container-shell">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-wide text-accent">Seller dashboard</p>
              <h1 className="mt-2 text-3xl font-black">Tokyo Standard Goods</h1>
              <p className="mt-2 text-sm text-sumi">Manage catalog quality, inventory, fulfillment, promotions, payouts, customer reviews, and store performance.</p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-sm font-black text-accent">
              <BadgeCheck className="h-4 w-4" /> Verified seller
            </span>
          </div>
          <div className="dashboard-grid">
            {[
              ["Revenue", "$84,220", DollarSign],
              ["Orders", "1,284", PackageCheck],
              ["Stock alerts", "12", Boxes],
              ["Rating", "4.9", Star]
            ].map(([label, value, Icon]) => (
              <div key={label as string} className="rounded-md border border-line bg-white p-5 shadow-soft">
                <Icon className="mb-4 h-6 w-6 text-accent" />
                <p className="text-sm text-sumi">{label as string}</p>
                <p className="mt-1 text-2xl font-black">{value as string}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
            <section className="rounded-md border border-line bg-white p-6 shadow-soft">
              <h2 className="text-xl font-black">Seller revenue</h2>
              <DashboardChart />
            </section>
            <aside className="rounded-md border border-line bg-white p-6 shadow-soft">
              <h2 className="text-xl font-black">Seller tools</h2>
              <div className="mt-4 grid gap-3">
                {[
                  [CloudUpload, "Add product and image upload", "Publish high-resolution product media and details"],
                  [Boxes, "Bulk product upload", "Import and validate catalog inventory"],
                  [Truck, "Shipment update", "Packed, shipped, delivery statuses"],
                  [TicketPercent, "Coupon creation", "Discount rules and expiry dates"]
                ].map(([Icon, title, detail]) => (
                  <div key={title as string} className="rounded-md bg-mist p-4">
                    <Icon className="mb-2 h-5 w-5 text-accent" />
                    <p className="font-black">{title as string}</p>
                    <p className="mt-1 text-sm text-sumi">{detail as string}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
          <section className="mt-6 rounded-md border border-line bg-white p-6 shadow-soft">
            <h2 className="text-xl font-black">Inventory management</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-mist text-xs uppercase text-sumi">
                  <tr>
                    <th className="p-3">Product</th>
                    <th className="p-3">SKU</th>
                    <th className="p-3">Stock</th>
                    <th className="p-3">Price</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {sellerProducts.map((product) => (
                    <tr key={product.id}>
                      <td className="p-3 font-bold">{product.name}</td>
                      <td className="p-3">{product.sku}</td>
                      <td className="p-3">{product.stockQuantity}</td>
                      <td className="p-3">{formatMoney(product.discountPrice)}</td>
                      <td className="p-3 text-accent">{product.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </PageShell>
  );
}

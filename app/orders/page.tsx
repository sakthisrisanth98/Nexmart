import Link from "next/link";
import { CheckCircle2, Clock, Package, RotateCcw } from "lucide-react";
import { formatMoney, orderTimeline, orders, products } from "@/lib/data";
import { PageShell } from "@/components/page-shell";

export default function OrdersPage() {
  return (
    <PageShell>
      <main className="container-shell py-10">
        <h1 className="text-3xl font-black">My orders</h1>
        <p className="mt-2 text-sm text-sumi">Track order timelines, returns, refunds, shipment updates, and support tickets.</p>
        <div className="mt-8 space-y-5">
          {orders.map((order) => (
            <article key={order.id} className="rounded-md border border-line bg-white p-5">
              <div className="flex flex-col gap-3 border-b border-line pb-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm text-sumi">Order ID</p>
                  <h2 className="text-xl font-black">{order.id}</h2>
                </div>
                <div className="flex flex-wrap gap-3 text-sm">
                  <span className="rounded-full bg-mist px-3 py-1 font-bold">{order.status}</span>
                  <span className="rounded-full bg-teal-50 px-3 py-1 font-bold text-accent">{formatMoney(order.total)}</span>
                </div>
              </div>
              <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_280px]">
                <div>
                  <div className="grid gap-3 md:grid-cols-6">
                    {orderTimeline.map((step, index) => {
                      const active = orderTimeline.indexOf(order.status as (typeof orderTimeline)[number]) >= index || order.status === "Shipped";
                      return (
                        <div key={step} className="text-sm">
                          <div className={`mb-2 grid h-9 w-9 place-items-center rounded-full ${active ? "bg-accent text-white" : "bg-mist text-slate-400"}`}>
                            {active ? <CheckCircle2 className="h-5 w-5" /> : <Clock className="h-5 w-5" />}
                          </div>
                          <p className="font-bold">{step}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="rounded-md bg-mist p-4 text-sm">
                  <p className="mb-2 font-black">Items</p>
                  {order.items.map((item) => {
                    const product = products.find((entry) => entry.id === item.productId);
                    return <p key={item.productId} className="text-sumi">{product?.brand} · Qty {item.quantity}</p>;
                  })}
                  <div className="mt-4 flex gap-2">
                    <Link href="/order-tracking" className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 font-bold"><Package className="h-4 w-4" /> Track</Link>
                    <Link href="/return-policy" className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 font-bold"><RotateCcw className="h-4 w-4" /> Return</Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </PageShell>
  );
}

import { AlertTriangle, BarChart3, Boxes, CreditCard, ShieldAlert, Store, UsersRound } from "lucide-react";
import { DashboardChart } from "@/components/dashboard-chart";
import { PageShell } from "@/components/page-shell";
import { categories, formatMoney, orders, products, sellers } from "@/lib/data";
import { ApprovalList } from "@/components/approval-list";

export default function AdminPage() {
  return (
    <PageShell>
      <main className="bg-mist py-10">
        <div className="container-shell">
          <div className="mb-8">
            <p className="text-xs font-black uppercase tracking-wide text-accent">Admin dashboard</p>
            <h1 className="mt-2 text-3xl font-black">Marketplace control center</h1>
            <p className="mt-2 text-sm text-sumi">Monitor marketplace health, approve inventory, manage sellers, review payments, resolve returns, and control merchandising.</p>
          </div>
          <div className="dashboard-grid">
            {[
              ["Total sales", "$336,800", BarChart3],
              ["Total orders", "8,492", Boxes],
              ["Total users", "42,180", UsersRound],
              ["Total sellers", sellers.length.toString(), Store],
              ["Pending approvals", "18", AlertTriangle],
              ["Payment tracking", "99.2%", CreditCard]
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
              <h2 className="text-xl font-black">Daily sales and monthly revenue</h2>
              <DashboardChart />
            </section>
            <aside className="rounded-md border border-line bg-white p-6 shadow-soft">
              <h2 className="text-xl font-black">Fraud monitoring</h2>
              <div className="mt-4 space-y-3">
                {["Velocity check on checkout", "Refund anomaly detection", "Seller payout risk score", "Payment verification logs"].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-md bg-mist p-3 text-sm font-bold">
                    <ShieldAlert className="h-5 w-5 text-vermilion" />
                    {item}
                  </div>
                ))}
              </div>
            </aside>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <section className="rounded-md border border-line bg-white p-6 shadow-soft">
              <h2 className="text-xl font-black">Product approval</h2>
              <ApprovalList products={products.slice(0, 4)} />
            </section>
            <section className="rounded-md border border-line bg-white p-6 shadow-soft">
              <h2 className="text-xl font-black">Category and homepage control</h2>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {categories.slice(0, 10).map((category) => (
                  <div key={category.id} className="rounded-md bg-mist p-3 text-sm font-bold">{category.name}</div>
                ))}
              </div>
            </section>
          </div>
          <section className="mt-6 rounded-md border border-line bg-white p-6 shadow-soft">
            <h2 className="text-xl font-black">Recent orders, refunds, and returns</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-mist text-xs uppercase text-sumi">
                  <tr>
                    <th className="p-3">Order</th>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Payment</th>
                    <th className="p-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td className="p-3 font-bold">{order.id}</td>
                      <td className="p-3">{order.customer}</td>
                      <td className="p-3">{order.status}</td>
                      <td className="p-3">{formatMoney(order.total)}</td>
                      <td className="p-3 text-accent">Review</td>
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

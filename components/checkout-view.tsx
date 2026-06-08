"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Banknote, CheckCircle2, CreditCard, Landmark, MapPin, PackageCheck, ShieldCheck, Smartphone, Truck, WalletCards } from "lucide-react";
import { formatMoney, paymentMethods } from "@/lib/data";
import { useCart } from "./cart-context";

const paymentDetails = {
  "Credit card test payment": { detail: "Visa, Mastercard, and secure card verification", Icon: CreditCard },
  "Debit card test payment": { detail: "Pay directly with your bank-issued debit card", Icon: CreditCard },
  "UPI test mode": { detail: "Approve instantly from a supported UPI app", Icon: Smartphone },
  "Cash on delivery": { detail: "Pay when your tracked order arrives", Icon: Banknote },
  "Wallet simulation": { detail: "Use your simulated Nexmart wallet balance", Icon: WalletCards },
  "Stripe test mode": { detail: "Secure Stripe sandbox checkout", Icon: ShieldCheck },
  "Razorpay test mode": { detail: "Cards, UPI, and wallet sandbox flow", Icon: Landmark }
};

export function CheckoutView() {
  const router = useRouter();
  const { items, subtotal, discount, tax, delivery, total, clearCart } = useCart();
  const [payment, setPayment] = useState("Stripe test mode");
  const [placing, setPlacing] = useState(false);
  const placeOrder = () => {
    if (!items.length || placing) return;
    setPlacing(true);
    window.localStorage.setItem("nexmart-last-payment", payment);
    clearCart();
    router.push("/orders?placed=1");
  };

  return (
    <main className="container-shell py-7 sm:py-10">
      <h1 className="text-3xl font-black">Secure checkout</h1>
      <div className="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-[1fr_360px] lg:gap-8">
        <section className="space-y-4">
          {[
            ["Login / guest checkout", "Continue with your Nexmart account or complete checkout as a guest.", CheckCircle2],
            ["Select address", "Avery Carter, 210 Market Street, San Francisco, CA.", MapPin],
            ["Delivery method", "Standard tracked delivery with shipment updates.", Truck],
            ["Payment", "Choose card, UPI, wallet, or cash on delivery with secure payment verification.", CreditCard],
            ["Review order", "Final stock check and coupon validation before confirmation.", PackageCheck]
          ].map(([title, description, Icon], index) => (
            <div key={title as string} className="rounded-md border border-line bg-white p-4 sm:p-5">
              <div className="flex items-start gap-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-mist text-sm font-black">{index + 1}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Icon className="h-5 w-5 text-accent" />
                    <h2 className="font-black">{title as string}</h2>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-sumi">{description as string}</p>
                </div>
              </div>
            </div>
          ))}
          <div className="rounded-md border border-line bg-mist p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-black uppercase tracking-wide text-accent">Protected payment</p>
                <h2 className="mt-1 font-black">Choose a payment method</h2>
              </div>
              <ShieldCheck className="h-6 w-6 text-accent" />
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {paymentMethods.map((method) => {
                const { detail, Icon } = paymentDetails[method as keyof typeof paymentDetails];
                const selected = payment === method;
                return (
                  <label key={method} className={`relative flex cursor-pointer items-start gap-3 border p-3.5 transition ${selected ? "border-accent bg-teal-50 shadow-sm" : "border-line bg-white hover:border-slate-300"}`}>
                    <input name="payment" type="radio" className="sr-only" checked={selected} onChange={() => setPayment(method)} />
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${selected ? "bg-accent text-white" : "bg-mist text-sumi"}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-black">{method.replace(" test payment", "").replace(" test mode", "")}</span>
                      <span className="mt-1 block text-[11px] leading-4 text-sumi">{detail}</span>
                    </span>
                    {selected && <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />}
                  </label>
                );
              })}
            </div>
          </div>
        </section>
        <aside className="h-fit rounded-md border border-line bg-white p-5 shadow-soft lg:sticky lg:top-40 lg:p-6">
          <div className="flex items-center gap-2 text-sm font-black text-accent">
            <ShieldCheck className="h-5 w-5" />
            Secure checkout
          </div>
          <div className="mt-5 space-y-3 text-sm">
            <p className="flex justify-between"><span>Subtotal</span><b>{formatMoney(subtotal)}</b></p>
            <p className="flex justify-between text-accent"><span>Discount</span><b>-{formatMoney(discount)}</b></p>
            <p className="flex justify-between"><span>Tax</span><b>{formatMoney(tax)}</b></p>
            <p className="flex justify-between"><span>Delivery</span><b>{delivery === 0 ? "Free" : formatMoney(delivery)}</b></p>
          </div>
          <div className="mt-5 border-t border-line pt-5">
            <p className="flex justify-between text-xl font-black"><span>Total</span><span>{formatMoney(total)}</span></p>
            {items.length ? (
              <button onClick={placeOrder} disabled={placing} className="mt-5 flex h-12 w-full items-center justify-center rounded-md bg-ink text-sm font-black text-white hover:bg-accent disabled:cursor-wait disabled:bg-slate-400">
                {placing ? "Confirming order..." : `Place order with ${payment}`}
              </button>
            ) : (
              <Link href="/products" className="mt-5 flex h-12 items-center justify-center rounded-md bg-ink text-sm font-black text-white hover:bg-accent">Browse products</Link>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
}

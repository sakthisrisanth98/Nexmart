import Link from "next/link";
import { BadgeCheck, CreditCard, Headphones, ShieldCheck, Store, Truck, Undo2 } from "lucide-react";
import { NewsletterForm } from "./newsletter-form";
import { BrandLogo } from "./brand-logo";

const companyLinks = ["About", "Contact", "Careers", "Terms", "Privacy Policy"];
const customerLinks = ["Help Center", "My Orders", "Order Tracking", "Return Policy", "Support Tickets"];
const sellerLinks = ["Sell on Nexmart", "Seller Dashboard", "Seller Verification", "Payouts"];

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-[#f4f6f7]">
      <div className="border-b border-line bg-white">
        <div className="container-shell grid gap-px bg-line py-px sm:grid-cols-3 sm:gap-4 sm:bg-transparent sm:py-7">
          <p className="flex items-center gap-3 bg-white px-3 py-4 text-sm font-bold sm:p-0"><ShieldCheck className="h-6 w-6 shrink-0 text-accent" /> Secure payments and verified sellers</p>
          <p className="flex items-center gap-3 bg-white px-3 py-4 text-sm font-bold sm:p-0"><Truck className="h-6 w-6 shrink-0 text-accent" /> Tracked delivery with clear updates</p>
          <p className="flex items-center gap-3 bg-white px-3 py-4 text-sm font-bold sm:p-0"><Undo2 className="h-6 w-6 shrink-0 text-accent" /> Transparent returns and refunds</p>
        </div>
      </div>
      <div className="container-shell grid grid-cols-2 gap-x-5 gap-y-8 py-8 lg:grid-cols-[1.4fr_0.8fr_0.9fr_0.9fr] lg:gap-7 lg:py-12">
        <div className="col-span-2 border-b border-line pb-7 lg:col-span-1 lg:border-0 lg:pb-0">
          <div className="mb-4"><BrandLogo footer /></div>
          <p className="max-w-md text-sm leading-6 text-sumi">
            An English-only premium marketplace with trusted shopping, verified sellers, secure checkout, detailed product information, delivery tracking, and professional commerce operations.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-black text-sumi">
            <span className="inline-flex items-center gap-1 border border-line bg-white px-2.5 py-2"><CreditCard className="h-3.5 w-3.5 text-accent" /> Secure checkout</span>
            <span className="inline-flex items-center gap-1 border border-line bg-white px-2.5 py-2"><BadgeCheck className="h-3.5 w-3.5 text-accent" /> Verified sellers</span>
            <span className="inline-flex items-center gap-1 border border-line bg-white px-2.5 py-2"><Headphones className="h-3.5 w-3.5 text-accent" /> Customer care</span>
          </div>
        </div>
        <div>
          <p className="mb-4 text-sm font-black uppercase tracking-wide text-ink">Customer Care</p>
          <FooterLinks links={customerLinks} />
        </div>
        <div>
          <p className="mb-4 text-sm font-black uppercase tracking-wide text-ink">Company</p>
          <FooterLinks links={companyLinks} />
        </div>
        <div className="col-span-2 sm:col-span-1 lg:col-span-1">
          <p className="mb-4 flex items-center gap-2 text-sm font-black uppercase tracking-wide text-ink"><Store className="h-4 w-4 text-accent" /> Marketplace</p>
          <FooterLinks links={sellerLinks} />
          <NewsletterForm />
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-shell flex flex-col gap-2 py-4 text-xs text-sumi sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright 2026 Nexmart. Marketplace operations built around trust and clarity.</p>
          <p>Secure payments | Tracked delivery | Transparent returns</p>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({ links }: { links: string[] }) {
  return (
    <div className="grid gap-2.5">
      {links.map((link) => (
        <Link key={link} href={`/${link.toLowerCase().replaceAll(" ", "-")}`} className="text-sm text-sumi hover:text-accent">
          {link}
        </Link>
      ))}
    </div>
  );
}

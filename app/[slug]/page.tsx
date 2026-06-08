import { Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/page-shell";

const pageContent: Record<string, { title: string; body: string[] }> = {
  about: {
    title: "About Nexmart",
    body: [
      "Nexmart means Next Generation Marketplace: a premium English-only multi-vendor e-commerce platform built for trust, speed, clean design, and strong business workflows.",
      "Customers shop detailed catalogs from verified sellers, with secure payments, clear delivery updates, transparent returns, and responsive support."
    ]
  },
  contact: {
    title: "Contact",
    body: ["Contact customer care for account access, product questions, delivery updates, returns, refunds, and seller support."]
  },
  "help-center": {
    title: "Help Center",
    body: ["Find help for account access, orders, returns, refunds, payments, seller onboarding, image upload, and marketplace policies."]
  },
  terms: {
    title: "Terms",
    body: ["These terms explain customer purchases, seller responsibilities, product standards, payments, returns, and marketplace enforcement."]
  },
  "privacy-policy": {
    title: "Privacy Policy",
    body: ["Nexmart protects account, order, payment, and communication data with secure access controls and privacy-aware account management."]
  },
  "return-policy": {
    title: "Return Policy",
    body: ["Return eligibility is stored per product. Orders can move through return requested, refund processing, and refunded states."]
  },
  deals: {
    title: "Deals",
    body: ["Limited-time marketplace offers with coupon support, discount filters, and campaign-ready homepage sections."]
  },
  "new-arrivals": {
    title: "New Arrivals",
    body: ["Recently approved products from verified sellers, ready for category and homepage merchandising."]
  },
  "best-sellers": {
    title: "Best Sellers",
    body: ["Products ranked by sales, ratings, review count, and marketplace trust signals."]
  },
  "brand-store": {
    title: "Brand Store",
    body: ["Brand pages can group products, campaigns, trust badges, and seller-managed collections."]
  },
  "seller-store": {
    title: "Seller Store",
    body: ["Seller storefronts show verification, ratings, total sales, response rate, and active catalog."]
  },
  "sign-up": {
    title: "Sign up",
    body: ["Create a customer account or begin seller registration with secure, role-aware access."]
  },
  profile: {
    title: "Profile",
    body: ["Customer profile management includes saved details, account security, support history, and preferences."]
  },
  "address-book": {
    title: "Address Book",
    body: ["Multiple saved addresses can be selected during checkout and delivery estimation."]
  },
  payment: {
    title: "Payment",
    body: ["Choose credit card, debit card, UPI, cash on delivery, or wallet payment with secure verification."]
  },
  "order-success": {
    title: "Order Success",
    body: ["Order confirmation connects to shipment tracking, customer notifications, and invoice-ready order records."]
  },
  "order-tracking": {
    title: "Order Tracking",
    body: ["Orders support placed, payment pending, payment success, packed, shipped, out for delivery, delivered, cancelled, return requested, refund processing, and refunded states."]
  },
  "return-request": {
    title: "Return Request",
    body: ["Customers can request returns for eligible products with admin refund approval workflows."]
  },
  "refund-status": {
    title: "Refund Status",
    body: ["Refund status tracking is modeled from request through approval, processing, and completion."]
  },
  reviews: {
    title: "Reviews",
    body: ["Read verified-purchase reviews, rating breakdowns, customer photos, and seller responses before buying."]
  },
  "support-tickets": {
    title: "Support Tickets",
    body: ["Open and track customer support requests with clear ownership, status updates, and escalation."]
  }
};

export default async function InfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = pageContent[slug] ?? {
    title: "Nexmart",
    body: ["Explore Nexmart services, policies, and trusted marketplace support."]
  };

  return (
    <PageShell>
      <main className="container-shell py-14">
        <div className="max-w-3xl">
          <p className="text-xs font-black uppercase tracking-wide text-accent">Nexmart customer care</p>
          <h1 className="mt-2 text-4xl font-black">{content.title}</h1>
          <div className="mt-6 space-y-4 text-lg leading-8 text-sumi">
            {content.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="rounded-md border border-line p-5"><ShieldCheck className="mb-3 h-6 w-6 text-accent" /><b>Trust-first design</b><p className="mt-2 text-sm text-sumi">Clear policies, seller data, reviews, and secure checkout.</p></div>
          <div className="rounded-md border border-line p-5"><MessageCircle className="mb-3 h-6 w-6 text-accent" /><b>Responsive support</b><p className="mt-2 text-sm text-sumi">Customer care, seller assistance, and clear escalation.</p></div>
          <div className="rounded-md border border-line p-5"><Mail className="mb-3 h-6 w-6 text-accent" /><b>Notifications</b><p className="mt-2 text-sm text-sumi">Order, shipment, refund, and seller updates.</p></div>
        </div>
      </main>
    </PageShell>
  );
}

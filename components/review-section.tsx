"use client";

import { useState } from "react";
import { BadgeCheck, Camera, Check, ThumbsUp, Star } from "lucide-react";
import { Product } from "@/lib/types";

const reviewBodies = [
  ["Excellent quality and careful packaging", "The item matched the listing, arrived safely, and the finish feels premium. Delivery updates were accurate throughout."],
  ["Clear product information and reliable delivery", "Specifications, dimensions, and warranty details made the decision easy. The seller dispatched the order quickly."],
  ["A purchase I would confidently recommend", "Good value for the price and exactly as pictured. Customer support answered my delivery question without delay."]
] as const;

export function ReviewSection({ product }: { product: Product }) {
  const [helpful, setHelpful] = useState<number[]>([]);
  const [writing, setWriting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fiveStar = Math.max(64, Math.round(product.rating * 16));
  const distribution = [fiveStar, 18, 9, 5, 4];

  return (
    <section id="reviews" className="border border-line bg-white p-5 md:p-7">
      <div className="flex flex-col gap-5 border-b border-line pb-6 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-xs font-black uppercase text-accent">Customer feedback</p>
          <h2 className="mt-1 text-2xl font-black">Ratings and verified reviews</h2>
          <p className="mt-2 text-sm text-sumi">Reviews are connected to completed purchases and moderated for marketplace quality.</p>
        </div>
        <button onClick={() => setWriting((current) => !current)} className="inline-flex h-11 items-center justify-center gap-2 border border-ink px-4 text-sm font-black hover:bg-ink hover:text-white">
          <Camera className="h-4 w-4" /> {writing ? "Close review form" : "Write a review"}
        </button>
      </div>
      {writing && (
        <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); setWriting(false); }} className="grid gap-3 border-b border-line bg-mist p-5 md:grid-cols-[180px_1fr_auto]">
          <select aria-label="Review rating" className="h-11 border border-line bg-white px-3 text-sm font-bold"><option>5 stars</option><option>4 stars</option><option>3 stars</option><option>2 stars</option><option>1 star</option></select>
          <input required placeholder="Share your experience with this product" className="h-11 border border-line bg-white px-3 text-sm outline-none focus:border-accent" />
          <button type="submit" className="h-11 bg-ink px-5 text-sm font-black text-white hover:bg-accent">Submit review</button>
        </form>
      )}
      {submitted && <p className="border-b border-line bg-teal-50 px-5 py-3 text-sm font-bold text-accent">Thank you. Your review was submitted for verification.</p>}
      <div className="grid gap-7 py-6 lg:grid-cols-[260px_1fr]">
        <div className="border-b border-line pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-7">
          <div className="flex items-end gap-2"><span className="text-5xl font-black">{product.rating}</span><span className="pb-1 text-sm text-sumi">out of 5</span></div>
          <div className="mt-2 flex gap-1 text-gold">{Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-5 w-5 fill-gold" />)}</div>
          <p className="mt-2 text-sm font-bold">{product.reviewCount.toLocaleString()} global ratings</p>
          <div className="mt-5 space-y-2">
            {distribution.map((percentage, index) => (
              <div key={percentage + index} className="grid grid-cols-[42px_1fr_36px] items-center gap-2 text-xs">
                <span>{5 - index} star</span>
                <div className="h-2 overflow-hidden bg-mist"><div className="h-full bg-gold" style={{ width: `${percentage}%` }} /></div>
                <span className="text-right text-sumi">{percentage}%</span>
              </div>
            ))}
          </div>
        </div>
        <div className="divide-y divide-line">
          {reviewBodies.map(([title, body], index) => (
            <article key={title} className="py-5 first:pt-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-xs font-black text-white">{["AC", "JM", "SK"][index]}</span>
                <b>{["Avery C.", "Jordan M.", "Sora K."][index]}</b>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-accent"><BadgeCheck className="h-4 w-4" /> Verified purchase</span>
                <span className="ml-auto text-xs text-sumi">{["May 28, 2026", "May 19, 2026", "May 7, 2026"][index]}</span>
              </div>
              <div className="mt-3 flex items-center gap-2"><span className="flex text-gold">{Array.from({ length: 5 }).map((_, star) => <Star key={star} className="h-4 w-4 fill-gold" />)}</span><h3 className="font-black">{title}</h3></div>
              <p className="mt-2 text-sm leading-6 text-sumi">{body}</p>
              <button onClick={() => setHelpful((current) => [...new Set([...current, index])])} className="mt-3 inline-flex items-center gap-2 border border-line px-3 py-2 text-xs font-bold hover:bg-mist">
                {helpful.includes(index) ? <Check className="h-4 w-4 text-accent" /> : <ThumbsUp className="h-4 w-4" />}
                {helpful.includes(index) ? "Marked helpful" : "Helpful"}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { Check, Mail } from "lucide-react";

export function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <form onSubmit={(event) => { event.preventDefault(); setSubscribed(true); }} className="mt-6">
      <div className="flex gap-2">
        <input required type="email" className="h-11 min-w-0 flex-1 border border-line px-3 text-sm outline-none focus:border-accent" placeholder="Email for offers" />
        <button type="submit" className="grid h-11 w-11 place-items-center bg-ink text-white hover:bg-accent" aria-label="Subscribe">
          {subscribed ? <Check className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
        </button>
      </div>
      {subscribed && <p className="mt-2 text-xs font-bold text-accent">You are subscribed to Nexmart offers.</p>}
    </form>
  );
}

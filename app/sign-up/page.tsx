"use client";

import { useRouter } from "next/navigation";
import { FormEvent } from "react";
import { ShieldCheck, UserPlus } from "lucide-react";
import { PageShell } from "@/components/page-shell";

export default function SignUpPage() {
  const router = useRouter();
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push("/profile");
  };

  return (
    <PageShell>
      <main className="container-shell grid min-h-[650px] place-items-center py-12">
        <form onSubmit={submit} className="w-full max-w-xl border border-line bg-white p-7 shadow-soft">
          <div className="flex items-center gap-3"><UserPlus className="h-6 w-6 text-accent" /><h1 className="text-2xl font-black">Create your Nexmart account</h1></div>
          <p className="mt-2 text-sm leading-6 text-sumi">Save addresses, track orders, manage returns, and check out faster.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-black">First name<input required className="mt-2 h-12 w-full border border-line px-3 font-normal outline-none focus:border-accent" /></label>
            <label className="text-sm font-black">Last name<input required className="mt-2 h-12 w-full border border-line px-3 font-normal outline-none focus:border-accent" /></label>
          </div>
          <label className="mt-4 block text-sm font-black">Email<input required type="email" className="mt-2 h-12 w-full border border-line px-3 font-normal outline-none focus:border-accent" /></label>
          <label className="mt-4 block text-sm font-black">Password<input required minLength={8} type="password" className="mt-2 h-12 w-full border border-line px-3 font-normal outline-none focus:border-accent" /></label>
          <button className="mt-6 flex h-12 w-full items-center justify-center gap-2 bg-ink text-sm font-black text-white hover:bg-accent"><ShieldCheck className="h-4 w-4" />Create secure account</button>
        </form>
      </main>
    </PageShell>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, UserPlus } from "lucide-react";
import Link from "next/link";

export function LoginForm() {
  const router = useRouter();
  const [role, setRole] = useState("Customer");
  const [remember, setRemember] = useState(true);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    window.localStorage.setItem("nexmart-session-role", role);
    window.localStorage.setItem("nexmart-remember-session", String(remember));
    if (role === "Admin") router.push("/admin");
    else if (role === "Seller") router.push("/seller");
    else router.push("/profile");
  };

  return (
    <form onSubmit={submit} className="border border-line bg-white p-6 shadow-soft">
      <div className="mb-6 flex items-center gap-3">
        <ShieldCheck className="h-6 w-6 text-accent" />
        <h2 className="text-2xl font-black">Sign in securely</h2>
      </div>
      <label className="block text-sm font-black">Email</label>
      <input required type="email" className="mt-2 h-12 w-full border border-line px-3 outline-none focus:border-accent" placeholder="name@example.com" />
      <label className="mt-4 block text-sm font-black">Password</label>
      <input required type="password" className="mt-2 h-12 w-full border border-line px-3 outline-none focus:border-accent" placeholder="Enter your password" />
      <select value={role} onChange={(event) => setRole(event.target.value)} aria-label="Account type" className="mt-4 h-12 w-full border border-line px-3 outline-none focus:border-accent">
        <option>Customer</option>
        <option>Seller</option>
        <option>Admin</option>
      </select>
      <label className="mt-4 flex items-center gap-2 text-sm font-bold text-sumi"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} className="h-4 w-4 accent-accent" />Keep me signed in on this device</label>
      <button type="submit" className="mt-5 flex h-12 w-full items-center justify-center gap-2 bg-ink text-sm font-black text-white hover:bg-accent">
        <ShieldCheck className="h-4 w-4" />
        Continue
      </button>
      <Link href="/sign-up" className="mt-4 flex items-center justify-center gap-2 text-sm font-bold text-accent">
        <UserPlus className="h-4 w-4" />
        Create account
      </Link>
    </form>
  );
}

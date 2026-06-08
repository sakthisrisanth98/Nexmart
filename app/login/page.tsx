import Image from "next/image";
import { PageShell } from "@/components/page-shell";
import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <PageShell>
      <main className="container-shell grid items-center gap-5 py-7 sm:gap-8 sm:py-10 lg:min-h-[680px] lg:grid-cols-[1fr_430px]">
        <div className="relative -mx-3 aspect-[3/2] overflow-hidden sm:mx-0">
          <Image
            src="/marketplace-assets/auth/nexmart-login.png"
            alt="Secure Nexmart account access"
            fill
            priority
            sizes="(min-width: 1024px) 65vw, 100vw"
            className="object-cover"
          />
        </div>
        <LoginForm />
      </main>
    </PageShell>
  );
}

import { CartProvider } from "./cart-context";
import { Footer } from "./footer";
import { Header } from "./header";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <Header />
      {children}
      <Footer />
    </CartProvider>
  );
}

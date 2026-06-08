"use client";

import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { products } from "@/lib/data";
import { CartItem } from "@/lib/types";

type CartContextValue = {
  items: CartItem[];
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
  discount: number;
  tax: number;
  delivery: number;
  total: number;
  count: number;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("nexmart-cart");
      if (saved) {
        setItems(JSON.parse(saved) as CartItem[]);
      }
    } catch {
      setItems([]);
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem("nexmart-cart", JSON.stringify(items));
    } catch {
      // Storage can be unavailable in private or embedded browser sessions.
    }
  }, [items]);

  const addItem = (productId: string) => {
    setItems((current) => {
      const existing = current.find((item) => item.productId === productId);
      if (existing) {
        return current.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...current, { productId, quantity: 1 }];
    });
  };

  const removeItem = (productId: string) => {
    setItems((current) => current.filter((item) => item.productId !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    setItems((current) =>
      quantity <= 0
        ? current.filter((item) => item.productId !== productId)
        : current.map((item) => item.productId === productId ? { ...item, quantity } : item)
    );
  };

  const clearCart = () => setItems([]);

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, item) => {
      const product = products.find((entry) => entry.id === item.productId);
      return sum + (product?.discountPrice ?? 0) * item.quantity;
    }, 0);
    const discount = subtotal === 0 ? 0 : subtotal > 300 ? subtotal * 0.08 : subtotal * 0.03;
    const tax = subtotal * 0.07;
    const delivery = subtotal === 0 || subtotal > 100 ? 0 : 8;
    return {
      subtotal,
      discount,
      tax,
      delivery,
      total: subtotal - discount + tax + delivery,
      count: items.reduce((sum, item) => sum + item.quantity, 0)
    };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        ...totals
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}

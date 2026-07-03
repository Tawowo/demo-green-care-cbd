"use client";

import { createContext, useCallback, useContext, useMemo, useState, ReactNode } from "react";
import { Product } from "./data";

export interface CartItem {
  product: Product;
  qty: number;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  total: number;
  isOpen: boolean;
  toast: Product | null;
  orderMessage: string;
  addItem: (p: Product) => void;
  removeItem: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  openCart: () => void;
  closeCart: () => void;
  clearToast: () => void;
  startOrder: () => void;
  clearOrderMessage: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState<Product | null>(null);
  const [orderMessage, setOrderMessage] = useState("");

  const addItem = useCallback((p: Product) => {
    setItems((prev) => {
      const found = prev.find((i) => i.product.id === p.id);
      if (found) {
        return prev.map((i) => (i.product.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { product: p, qty: 1 }];
    });
    setToast(null);
    // léger délai pour relancer l'animation si on clique deux fois vite
    requestAnimationFrame(() => setToast(p));
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== id));
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => i.product.id !== id)
        : prev.map((i) => (i.product.id === id ? { ...i, qty } : i))
    );
  }, []);

  const total = useMemo(
    () => items.reduce((sum, i) => sum + i.product.price * i.qty, 0),
    [items]
  );
  const count = useMemo(() => items.reduce((sum, i) => sum + i.qty, 0), [items]);

  const startOrder = useCallback(() => {
    const lines = items.map(
      (i) => `• ${i.product.name} × ${i.qty} — ${(i.product.price * i.qty).toFixed(2).replace(".", ",")} €`
    );
    setOrderMessage(
      `Bonjour, je souhaite commander :\n${lines.join("\n")}\n\nTotal estimé : ${total
        .toFixed(2)
        .replace(".", ",")} €\nRetrait en boutique à La Flèche. Merci !`
    );
    setIsOpen(false);
    // scroll vers le formulaire de contact
    if (typeof window !== "undefined") {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }
  }, [items, total]);

  const value: CartContextValue = {
    items,
    count,
    total,
    isOpen,
    toast,
    orderMessage,
    addItem,
    removeItem,
    setQty,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
    clearToast: () => setToast(null),
    startOrder,
    clearOrderMessage: () => setOrderMessage(""),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart doit être utilisé dans <CartProvider>");
  return ctx;
}

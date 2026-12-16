"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useCatalog } from "@/features/catalog/provider";

type Item = { slug: string; quantity: number };
type Cart = { items: Item[]; ready: boolean; add: (slug: string) => void; setQuantity: (slug: string, quantity: number) => void; clear: () => void };
const CartContext = createContext<Cart | null>(null);
const key = "maison-demo-cart-v1";
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let saved: Item[] = [];
    try {
      const raw: unknown = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(raw)) {
        const unique = new Map<string, number>();
        for (const item of raw) {
          if (item && typeof item === "object" && "slug" in item && "quantity" in item &&
              typeof item.slug === "string" &&
              typeof item.quantity === "number" && Number.isInteger(item.quantity) && item.quantity > 0) {
            unique.set(item.slug, Math.min(item.quantity, 10));
          }
        }
        saved = [...unique].map(([slug, quantity]) => ({ slug, quantity }));
      }
    } catch { /* A blocked or invalid storage must not prevent shopping. */ }
    const initial = saved;
    queueMicrotask(() => { setItems(initial); setReady(true); });
  }, []);
  useEffect(() => { if (ready) { try { localStorage.setItem(key, JSON.stringify(items)); } catch {} } }, [items, ready]);
  function add(slug: string) {
    if (!ready) return;
    setItems(previous => previous.some(i => i.slug === slug)
      ? previous.map(i => i.slug === slug ? { ...i, quantity: Math.min(10, i.quantity + 1) } : i)
      : [...previous, { slug, quantity: 1 }]);
  }
  function setQuantity(slug: string, quantity: number) {
    if (!Number.isInteger(quantity)) return;
    setItems(previous => quantity <= 0 ? previous.filter(i => i.slug !== slug)
      : previous.map(i => i.slug === slug ? { ...i, quantity: Math.min(10, quantity) } : i));
  }
  return <CartContext.Provider value={{ items, ready, add, setQuantity, clear: () => setItems([]) }}>{children}</CartContext.Provider>;
}
export function useCart() {
  const { products } = useCatalog();
  const value = useContext(CartContext);
  if (!value) throw new Error("CartProvider is required");
  return { ...value, items: value.items.filter(item => products.some(product => product.slug === item.slug)), add: (slug: string) => { if (products.some(product => product.slug === slug)) value.add(slug); } };
}

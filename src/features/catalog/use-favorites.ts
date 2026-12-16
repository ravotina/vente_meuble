"use client";
import { useMemo, useSyncExternalStore } from "react";
import { useCatalog } from "@/features/catalog/provider";
const key = "maison-demo-favorites-v1";
const eventName = "maison-favorites-changed";
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(eventName, callback);
  return () => { window.removeEventListener("storage", callback); window.removeEventListener(eventName, callback); };
}
function snapshot() { try { return localStorage.getItem(key) ?? "[]"; } catch { return "[]"; } }
function serverSnapshot() { return "[]"; }
function parse(raw: string, products: import("./data").Product[]): string[] {
  try { const value: unknown = JSON.parse(raw); return Array.isArray(value) ? [...new Set(value.filter((id): id is string => typeof id === "string" && products.some(p => p.slug === id)))] : []; }
  catch { return []; }
}
export function useFavorites() {
  const { products } = useCatalog();
  const raw = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const favorites = useMemo(() => parse(raw, products), [raw, products]);
  function toggle(slug: string) {
    if (!products.some(p => p.slug === slug)) return false;
    const current = parse(snapshot(), products);
    try {
      localStorage.setItem(key, JSON.stringify(current.includes(slug) ? current.filter(id => id !== slug) : [...current, slug]));
      window.dispatchEvent(new Event(eventName));
      return true;
    } catch { return false; }
  }
  return { favorites, toggle };
}

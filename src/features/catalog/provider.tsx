"use client";
import { createContext, use, useContext, type ReactNode } from "react";
import type { Product } from "./data";

type Catalog = { materials: { id: string; name: string }[]; products: Product[]; categories: { id: string; name: string }[] };
const CatalogContext = createContext<Catalog | Promise<Catalog> | null>(null);
export function CatalogProvider({ value, children }: { value: Catalog | Promise<Catalog>; children: ReactNode }) {
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}
export function useCatalog() {
  const catalog = useContext(CatalogContext);
  if (!catalog) throw new Error("CatalogProvider is required");
  return "then" in catalog ? use(catalog) : catalog;
}

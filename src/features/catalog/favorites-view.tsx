"use client";
import { useTranslations } from "@/i18n/provider";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useCatalog } from "@/features/catalog/provider";
import { ProductCard } from "./product-card";
import { useFavorites } from "./use-favorites";
export function FavoritesView() {
  const { products } = useCatalog();
  const t = useTranslations();

  const { favorites } = useFavorites();
  const selected = products.filter(p => favorites.includes(p.slug));
  return selected.length ? <div className="product-grid">{selected.map(product => <ProductCard key={product.slug} product={product}/>)}</div>
    : <div className="empty-state"><h2>{t("favorites.empty.title")}</h2><p>{t("favorites.empty.description")}</p><Button nativeButton={false} render={<Link href="/catalogue"/>} className="pill dark">{t("common.actions.discoverCatalog")}</Button></div>;
}

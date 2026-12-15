"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { products } from "./data";
import { ProductCard } from "./product-card";
import { useFavorites } from "./use-favorites";
export function FavoritesView() {
  const { favorites } = useFavorites();
  const selected = products.filter(p => favorites.includes(p.slug));
  return selected.length ? <div className="product-grid">{selected.map(product => <ProductCard key={product.slug} product={product}/>)}</div>
    : <div className="empty-state"><h2>Gardez vos coups de cœur.</h2><p>Touchez le cœur sur une fiche du catalogue pour retrouver vos meubles ici.</p><Button nativeButton={false} render={<Link href="/catalogue"/>} className="pill dark">Découvrir notre catalogue</Button></div>;
}

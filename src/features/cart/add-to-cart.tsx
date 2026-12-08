"use client";
import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "./cart-provider";
export function AddToCart({ slug }: { slug: string }) {
  const { add, ready, items } = useCart();
  const [added, setAdded] = useState(false);
  const full = (items.find(i => i.slug === slug)?.quantity ?? 0) >= 10;
  return <div className="add-to-cart"><Button className="shop-button" size="lg" disabled={!ready || full} onClick={() => { add(slug); setAdded(true); }}>{added ? <Check /> : <ShoppingBag />}{full ? "Limite de 10 exemplaires atteinte" : "Ajouter au panier de démonstration"}</Button><p role="status">{added && <>Modèle ajouté. <Link href="/panier" className="underline">Voir mon panier</Link></>}</p></div>;
}

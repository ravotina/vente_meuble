"use client";
import { useTranslations } from "@/i18n/provider";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "./cart-provider";
export function AddToCart({ slug }: { slug: string }) {
  const t = useTranslations();

  const { add, ready, items } = useCart();
  const [added, setAdded] = useState(false);
  const full = (items.find(i => i.slug === slug)?.quantity ?? 0) >= 10;
  return <div className="add-to-cart"><Button className="shop-button" size="lg" disabled={!ready || full} onClick={() => { add(slug); setAdded(true); }}>{added ? <Check /> : <ShoppingBag />}{full ? t("cart.add.limit") : t("cart.add.button")}</Button><p role="status">{added && <>{t("cart.add.success")} <Link href="/panier" className="underline">{t("cart.add.viewCart")}</Link></>}</p></div>;
}

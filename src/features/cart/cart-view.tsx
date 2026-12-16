"use client";
import { useTranslations } from "@/i18n/provider";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCart } from "./cart-provider";
import { formatPrice } from "@/features/catalog/data";
import { useCatalog } from "@/features/catalog/provider";
export function CartView() {
  const { products } = useCatalog();
  const t = useTranslations();

  const { items, ready, setQuantity } = useCart();
  if (!ready) return <p role="status">{t("cart.loading")}</p>;
  if (!items.length) return <div className="empty-state"><h2>{t("cart.empty.title")}</h2><p>{t("cart.empty.description")}</p><Button nativeButton={false} render={<Link href="/catalogue"/>} className="pill dark">{t("common.actions.exploreCatalog")}</Button></div>;
  const total = items.reduce((sum, item) => sum + products.find(p=>p.slug===item.slug)!.price * item.quantity,0);
  return <div className="cart-layout"><div>{items.map(item=>{const p=products.find(p=>p.slug===item.slug)!;const quantityLabelId=`quantity-label-${item.slug}`;return <article className="cart-row" key={item.slug}><Image src={p.image} width={150} height={150} alt={p.name}/><div><Link href={`/produits/${p.slug}`}><h2>{p.name}</h2></Link><p>{p.madeToOrder ? t("navigation.customOrder") : t("common.availability.inStock")} {t("common.demoSuffix")}</p><div className="cart-quantity-control"><Label id={quantityLabelId} className="cart-quantity-label">{t("common.quantity")}</Label><Select value={String(item.quantity)} onValueChange={value=>{if(value!==null)setQuantity(p.slug,Number(value));}}><SelectTrigger aria-labelledby={quantityLabelId} className="cart-quantity-select"><SelectValue/></SelectTrigger><SelectContent className="store-select-content">{Array.from({length:10},(_,i)=><SelectItem key={i+1} value={String(i+1)}>{i+1}</SelectItem>)}</SelectContent></Select></div><Button variant="ghost" size="sm" aria-label={t("cart.removeLabel", { name: p.name })} onClick={()=>setQuantity(p.slug,0)}><Trash2 size={15}/>{t("common.actions.remove")}</Button></div><strong>{formatPrice(p.price*item.quantity)}</strong></article>})}</div><aside className="order-summary"><p className="eyebrow">{t("cart.selection")}</p><h2>{t("cart.summary.title")}</h2><div className="summary-line"><span>{t("cart.summary.items")}</span><strong>{formatPrice(total)}</strong></div><p className="fineprint">{t("cart.summary.notice")}</p><Button nativeButton={false} render={<Link href="/commande"/>} className="pill dark order-summary-action">{t("cart.summary.checkout")}</Button><Link className="text-link" href="/catalogue">{t("cart.summary.continueShopping")}</Link></aside></div>;
}

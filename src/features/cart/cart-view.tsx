"use client";
import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCart } from "./cart-provider";
import { products, formatPrice } from "@/features/catalog/data";
export function CartView() {
  const { items, ready, setQuantity } = useCart();
  if (!ready) return <p role="status">Chargement du panier…</p>;
  if (!items.length) return <div className="empty-state"><h2>Une place pour vos envies.</h2><p>Votre panier est vide. Découvrez les modèles de la collection.</p><Button nativeButton={false} render={<Link href="/catalogue"/>} className="pill dark">Explorer le catalogue</Button></div>;
  const total = items.reduce((sum, item) => sum + products.find(p=>p.slug===item.slug)!.price * item.quantity,0);
  return <div className="cart-layout"><div>{items.map(item=>{const p=products.find(p=>p.slug===item.slug)!;const quantityLabelId=`quantity-label-${item.slug}`;return <article className="cart-row" key={item.slug}><Image src={p.image} width={150} height={150} alt={p.name}/><div><Link href={`/produits/${p.slug}`}><h2>{p.name}</h2></Link><p>{p.madeToOrder ? "Sur commande" : "En stock"} · Démonstration</p><div className="cart-quantity-control"><Label id={quantityLabelId} className="cart-quantity-label">Quantité</Label><Select value={String(item.quantity)} onValueChange={value=>{if(value!==null)setQuantity(p.slug,Number(value));}}><SelectTrigger aria-labelledby={quantityLabelId} className="cart-quantity-select"><SelectValue/></SelectTrigger><SelectContent className="store-select-content">{Array.from({length:10},(_,i)=><SelectItem key={i+1} value={String(i+1)}>{i+1}</SelectItem>)}</SelectContent></Select></div><Button variant="ghost" size="sm" aria-label={`Retirer ${p.name}`} onClick={()=>setQuantity(p.slug,0)}><Trash2 size={15}/>Retirer</Button></div><strong>{formatPrice(p.price*item.quantity)}</strong></article>})}</div><aside className="order-summary"><p className="eyebrow">Votre sélection</p><h2>Récapitulatif</h2><div className="summary-line"><span>Articles</span><strong>{formatPrice(total)}</strong></div><p className="fineprint">Frais de transport régional et éventuelles prestations non inclus. Aucune transaction réelle.</p><Button nativeButton={false} render={<Link href="/commande"/>} className="pill dark order-summary-action">Préparer ma commande →</Button><Link className="text-link" href="/catalogue">Continuer ma sélection</Link></aside></div>;
}

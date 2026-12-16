"use client";
import { useTranslations } from "@/i18n/provider";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/features/cart/cart-provider";
import { formatPrice } from "@/features/catalog/data";
import { useCatalog } from "@/features/catalog/provider";
export function CheckoutForm() {
  const { products } = useCatalog();
  const t = useTranslations();

  const { items, ready } = useCart();
  const [region, setRegion] = useState("tana");
  const [message, setMessage] = useState("");
  if (!ready) return <p role="status">{t("checkout.loading")}</p>;
  if (!items.length) return <div className="empty-state"><h2>{t("checkout.empty.title")}</h2><p>{t("checkout.empty.description")}</p><Button nativeButton={false} render={<Link href="/catalogue"/>} className="pill dark">{t("common.actions.viewCatalog")}</Button></div>;
  const total=items.reduce((sum,i)=>sum+products.find(p=>p.slug===i.slug)!.price*i.quantity,0);
  function submit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); setMessage("checkout.success"); }
  return <div className="cart-layout"><form className="store-form" onSubmit={submit}><div className="form-notice">{t("checkout.notice")}</div><h2>{t("checkout.contact.title")}</h2><div className="store-form-field"><Label htmlFor="checkout-name">{t("checkout.contact.name")}</Label><Input id="checkout-name" name="name" autoComplete="off" required maxLength={100} placeholder={t("checkout.contact.namePlaceholder")}/></div><div className="store-form-field"><Label htmlFor="checkout-phone">{t("requestForm.phone")}</Label><Input id="checkout-phone" type="tel" name="phone" autoComplete="off" required pattern="[+0-9 ()-]{8,20}" placeholder="+261 …"/></div><h2>{t("checkout.delivery.title")}</h2><div className="store-form-field"><Label htmlFor="checkout-region">{t("checkout.delivery.destination")}</Label><Select items={{ tana: t("common.location.antananarivo"), faritra: t("checkout.delivery.region") }} name="region" value={region} onValueChange={value=>setRegion(value ?? "tana")}><SelectTrigger id="checkout-region" className="store-form-select"><SelectValue/></SelectTrigger><SelectContent className="store-select-content"><SelectItem value="tana">{t("common.location.antananarivo")}</SelectItem><SelectItem value="faritra">{t("checkout.delivery.region")}</SelectItem></SelectContent></Select></div><div className="store-form-field"><Label htmlFor="checkout-address">{region==="tana" ? t("checkout.delivery.address") : t("checkout.delivery.regionalAddress")}</Label><Textarea id="checkout-address" name="address" required maxLength={500} placeholder={t("checkout.delivery.addressPlaceholder")}/></div><p className="fineprint">{region==="tana" ? t("checkout.delivery.localNotice") : t("checkout.delivery.regionalNotice")}</p><h2>{t("checkout.payment.title")}</h2><p>{t("checkout.payment.description")}</p><p className="fineprint">{t("checkout.payment.notice")}</p><Button type="submit" className="shop-button">{t("checkout.submit")}</Button><p role="status" className="form-status">{t(message)}</p></form><aside className="order-summary"><p className="eyebrow">{t("common.demo")}</p><h2>{t("cart.selection")}</h2>{items.map(i=><div className="summary-line" key={i.slug}><span>{t(products.find(p=>p.slug===i.slug)!.name)} × {i.quantity}</span><strong>{formatPrice(products.find(p=>p.slug===i.slug)!.price*i.quantity)}</strong></div>)}<div className="summary-line"><span>{t("checkout.summary.subtotal")}</span><strong>{formatPrice(total)}</strong></div><p className="fineprint">{t("checkout.summary.notice")}</p><Link href="/panier" className="text-link">{t("checkout.summary.editCart")}</Link></aside></div>;
}

"use client";
import { useTranslations } from "@/i18n/provider";

import { ProductGallery } from "./product-gallery";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { formatPrice, type Product } from "./data";
export function ProductCard({ product, listing = false }: { product: Product; listing?: boolean }) {
  const t = useTranslations();

  return <article className="product-card"><div className="product-visual"><ProductGallery product={product}/></div><div className="product-info"><div>{listing && <p className="listing-product-status">{product.madeToOrder ? t("common.availability.madeToOrder") : t("common.availability.inStock")}</p>}<p className="eyebrow">{product.category}</p><h3><Link href={`/catalogue/${encodeURIComponent(product.slug)}`}>{product.name}</Link></h3>{listing && <p className="listing-product-description">{product.material}<br/>{product.dimensions}</p>}</div>{<p>{formatPrice(product.price)}</p>}</div><Button nativeButton={false} render={<Link href={`/catalogue/${encodeURIComponent(product.slug)}#demande-produit`}/>} className="product-quote-button" variant="outline">{t("common.actions.requestQuote")}</Button></article>;
}

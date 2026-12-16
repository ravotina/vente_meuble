import { getTranslations } from "@/i18n/server";
import { ProductDetailGallery } from "@/features/catalog/product-detail-gallery";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCatalog } from "@/features/catalog/server";
import { formatPrice } from "@/features/catalog/data";
import { ProductRequest } from "@/features/catalog/product-request";
export async function generateMetadata({ params }: { params: Promise<{slug:string}> }): Promise<Metadata> { const { products } = await getCatalog(); const {slug}=await params; const t = await getTranslations(); return {title:t(products.find(p=>p.slug===slug)?.name ?? "productPage.notFound")}; }
export default async function ProductPage({ params }: { params: Promise<{slug:string}> }) {
  const { products } = await getCatalog();
  const t = await getTranslations();

  const { slug } = await params; const product = products.find(p=>p.slug===slug); if(!product) notFound();
  return <section className="section">
    <nav className="breadcrumb" aria-label={t("common.breadcrumb")}>
      <Link href="/catalogue">{t("navigation.catalog")}</Link>
      <span>/</span>
      <span>{product.name}</span>
      </nav><div className="product-detail">
        <ProductDetailGallery product={product}/>
        <div className="detail-copy"><p className="eyebrow">{product.category}</p><h1>{product.name}</h1><p className="detail-price">{formatPrice(product.price)}</p><p>{product.description}</p><dl><div><dt>{t("productPage.dimensions")}</dt><dd>{product.dimensions}</dd></div><div><dt>{t("productPage.material")}</dt><dd>{product.material}</dd></div><div><dt>{t("productPage.availability")}</dt><dd>{product.madeToOrder ? t("common.availability.madeToOrder") : t("common.availability.inStock")}</dd></div></dl><ProductRequest key={slug} productName={product.name}/><Link className="text-link" href="/livraison-commandes">{t("productPage.deliveryLink")}</Link></div></div></section>;
}

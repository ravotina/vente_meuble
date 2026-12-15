import { getTranslations } from "@/i18n/server";
import Image from "next/image";
import type { Metadata } from "next";
import { products } from "@/features/catalog/data";
import { ProductCard } from "@/features/catalog/product-card";
export async function generateMetadata(): Promise<Metadata> { const t = await getTranslations(); return { title: t("navigation.selection") }; }
export default async function Selection() {
  const t = await getTranslations();
 return <><section className="selection-hero"><Image src="/images/dining.jpg" alt={t("projectsPage.examples.diningRoom.title")} fill sizes="100vw" priority/><div className="hero-shade"/><div><p className="eyebrow">{t("selectionPage.eyebrow")}</p><h1>{t("selectionPage.title")}<br /><em>{t("selectionPage.highlight")}</em></h1><p>{t("selectionPage.description")}</p></div></section><section className="section"><div className="section-heading"><div><p className="eyebrow">{t("selectionPage.collection.eyebrow")}</p><h2>{t("selectionPage.collection.title")}</h2></div></div><div className="product-grid">{products.map(p=><ProductCard key={p.slug} product={p}/>)}</div></section></>; }

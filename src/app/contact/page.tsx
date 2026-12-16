import { getTranslations } from "@/i18n/server";
import type { Metadata } from "next";
import Link from "next/link";
import { getCatalog } from "@/features/catalog/server";
import { ContactForm } from "@/features/contact/contact-form";
export async function generateMetadata(): Promise<Metadata> { const t = await getTranslations(); return {title: t("navigation.contact")}; }
export default async function Contact({ searchParams }: { searchParams: Promise<{ produit?: string | string[] }> }){
  const { products } = await getCatalog();
  const t = await getTranslations();
const params=await searchParams;const product=typeof params.produit==="string" ? products.find(item=>item.slug===params.produit) : undefined;return <section className="section page-section"><div className="page-heading"><p className="eyebrow">{t("contactPage.eyebrow")}</p><h1>{t("contactPage.title")}<br /><em>{t("contactPage.highlight")}</em></h1></div><div className="contact-layout"><div className="contact-copy"><h2>{t("contactPage.intro.title")}</h2><p>{t("contactPage.intro.description")}</p><div className="contact-details"><p className="eyebrow">{t("contactPage.location.title")}</p><p>{t("common.location.madagascar")}</p><p className="fineprint">{t("contactPage.location.description")}</p></div><Link className="text-link" href="/livraison-commandes">{t("contactPage.deliveryLink")}</Link></div><ContactForm key={product?.slug ?? "general"} productName={product?.name}/></div></section>;}

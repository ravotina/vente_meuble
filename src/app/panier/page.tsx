import { getTranslations } from "@/i18n/server";
import type { Metadata } from "next";
import { CartView } from "@/features/cart/cart-view";
export async function generateMetadata(): Promise<Metadata> { const t = await getTranslations(); return { title: t("navigation.cart") }; }
export default async function Panier() {
  const t = await getTranslations();
 return <section className="section page-section"><div className="page-heading"><p className="eyebrow">{t("cartPage.eyebrow")}</p><h1>{t("cartPage.title")}</h1></div><CartView/></section>; }

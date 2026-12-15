import { getTranslations } from "@/i18n/server";
import type { Metadata } from "next";
import { CheckoutForm } from "@/features/checkout/checkout-form";
export async function generateMetadata(): Promise<Metadata> { const t = await getTranslations(); return { title: t("navigation.checkout") }; }
export default async function Commande() {
  const t = await getTranslations();
return <section className="section page-section"><div className="page-heading"><p className="eyebrow">{t("checkoutPage.eyebrow")}</p><h1>{t("checkoutPage.title")}</h1><p>{t("checkoutPage.description")}</p></div><CheckoutForm/></section>;}

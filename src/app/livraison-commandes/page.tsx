import { getTranslations } from "@/i18n/server";
import type { Metadata } from "next";
import Link from "next/link";
import { Truck, PackageCheck, Wallet } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
export async function generateMetadata(): Promise<Metadata> { const t = await getTranslations(); return { title: t("seo.delivery.title") }; }
export default async function Livraison() {
  const t = await getTranslations();
 return <section className="section page-section"><div className="page-heading"><p className="eyebrow">{t("deliveryPage.eyebrow")}</p><h1>{t("customOrderPage.hero.highlight")}<br /><em>{t("deliveryPage.highlight")}</em></h1><p>{t("deliveryPage.description")}</p></div><div className="info-grid"><article><Truck/><span className="eyebrow">{t("deliveryPage.local.eyebrow")}</span><h2>{t("deliveryPage.local.title")}</h2><p>{t("deliveryPage.local.description")}</p></article><article><PackageCheck/><span className="eyebrow">{t("deliveryPage.regional.eyebrow")}</span><h2>{t("deliveryPage.regional.title")}</h2><p>{t("deliveryPage.regional.description")}</p></article><article><Wallet/><span className="eyebrow">{t("deliveryPage.payment.eyebrow")}</span><h2>{t("deliveryPage.payment.title")}</h2><p>{t("deliveryPage.payment.description")}</p></article></div><div className="faq"><h2>{t("deliveryPage.faq.title")}</h2><Accordion className="faq-accordion">{[
["deliveryPage.faq.regionalPayment.question", "deliveryPage.faq.regionalPayment.answer"],
["deliveryPage.faq.paymentProof.question", "deliveryPage.faq.paymentProof.answer"],
["deliveryPage.faq.assembly.question", "deliveryPage.faq.assembly.answer"],
["deliveryPage.faq.ordering.question", "deliveryPage.faq.ordering.answer"]
].map(([q,a])=><AccordionItem value={q} key={q} className="faq-item"><AccordionTrigger className="faq-trigger">{t(q)}</AccordionTrigger><AccordionContent className="faq-content"><p>{t(a)}</p></AccordionContent></AccordionItem>)}</Accordion></div><Button nativeButton={false} render={<Link href="/contact"/>} className="pill dark">{t("deliveryPage.cta")}</Button></section>; }

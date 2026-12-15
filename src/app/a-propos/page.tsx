import { getTranslations } from "@/i18n/server";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export async function generateMetadata(): Promise<Metadata> { const t = await getTranslations(); return {
  title: t("navigation.about"),
  description: t("seo.about.description"),
}; }
const services = [
  { title: "aboutPage.services.sales.title", image: "/images/sofa.jpg", alt: "common.images.greenSofaNatural", text: "aboutPage.services.sales.description", href: "/catalogue", link: "common.actions.exploreCatalog" },
  { title: "aboutPage.services.spaces.title", image: "/images/dining.jpg", alt: "common.images.brightDiningRoom", text: "aboutPage.services.spaces.description", href: "/contact", link: "aboutPage.services.spaces.cta" },
];
const methodologySteps = [
  ["customOrderPage.steps.contact.title", "customOrderPage.steps.contact.description"],
  ["customOrderPage.steps.validation.title", "customOrderPage.steps.validation.description"],
  ["customOrderPage.steps.design.title", "customOrderPage.steps.design.description"],
  ["customOrderPage.steps.production.title", "customOrderPage.steps.production.description"],
  ["customOrderPage.steps.delivery.title", "customOrderPage.steps.delivery.description"],
];
export default async function APropos() {
  const t = await getTranslations();

  return <div className="section page-section company-page about-page">
    <section className="about-hero" aria-labelledby="about-title">
      <div className="about-hero-copy"><p className="eyebrow">{t("aboutPage.hero.eyebrow")}</p><h1 id="about-title">{t("aboutPage.hero.title")}<br/><em>{t("aboutPage.hero.highlight")}</em></h1><p>{t("aboutPage.hero.description")}</p><Link href="/catalogue" className="pill dark">{t("common.actions.discoverCatalog")} <ArrowUpRight size={18}/></Link></div>
      <div className="about-hero-image"><Image src="/images/hero.jpg" alt={t("common.images.brightInterior")} fill preload sizes="(max-width: 800px) 90vw, 48vw"/><span>{t("aboutPage.hero.signature")}</span></div>
    </section>
    <section className="about-intro" aria-labelledby="qui-sommes-nous"><div><p className="eyebrow">{t("aboutPage.intro.eyebrow")}</p><h2 id="qui-sommes-nous">{t("aboutPage.intro.title")}<br/>{t("aboutPage.intro.highlight")}</h2><span className="about-section-label">{t("aboutPage.intro.label")}</span></div><div><p>{t("aboutPage.intro.description")}</p><p>{t("aboutPage.intro.approach")}</p><p>{t("aboutPage.intro.support")}</p></div></section>
    <section className="about-methodology" aria-labelledby="about-methodology-title"><div className="company-heading"><p className="eyebrow">{t("customOrderPage.method.eyebrow")}</p><h2 id="about-methodology-title">{t("customOrderPage.method.title")}</h2><p>{t("customOrderPage.method.description")}</p></div><ol className="project-steps">{methodologySteps.map(([title,description],index)=><li key={title}><span className="project-step-number" aria-hidden="true">0{index+1}</span><div><h3>{t("customOrderPage.method.stepLabel")} {index+1} — {t(title)}</h3><p>{t(description)}</p></div></li>)}</ol></section>
    <section className="about-services" aria-labelledby="activites"><div className="company-heading"><p className="eyebrow">{t("aboutPage.services.eyebrow")}</p><h2 id="activites">{t("aboutPage.services.title")}</h2><p>{t("aboutPage.services.description")}</p></div><div className="about-service-grid">{services.map((service,index)=><article key={service.title}><div className="about-service-image"><Image src={service.image} alt={t(service.alt)} fill sizes="(max-width: 800px) 90vw, 30vw"/></div><div className="about-service-copy"><p className="eyebrow">0{index+1} {t("aboutPage.services.label")}</p><h3>{t(service.title)}</h3><p>{t(service.text)}</p><Link className="text-link" href={service.href}>{t(service.link)} <ArrowUpRight size={18}/></Link></div></article>)}</div></section>
    <section className="about-contact" aria-labelledby="about-contact-title"><div><p className="eyebrow">{t("contactPage.eyebrow")}</p><h2 id="about-contact-title">{t("aboutPage.contact.title")}<br/>{t("aboutPage.contact.highlight")}</h2><p>{t("aboutPage.contact.description")}</p><Link className="pill light" href="/contact">{t("common.actions.discussInterior")} <ArrowUpRight size={18}/></Link></div><div className="about-contact-image"><Image src="/images/bedroom.jpg" alt={t("common.images.softBedroom")} fill sizes="(max-width: 800px) 90vw, 40vw"/></div></section>
  </div>;
}

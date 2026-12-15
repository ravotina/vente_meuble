import { getTranslations } from "@/i18n/server";
import type { Metadata } from "next";
import Image from "next/image";
import { RealisationsCarousel } from "@/features/references/realisations-carousel";
import Link from "next/link";
import { ArrowUpRight, Building2 } from "lucide-react";
import { realisations, clientReferences } from "@/features/references/data";

export async function generateMetadata(): Promise<Metadata> { const t = await getTranslations(); return { title: t("navigation.projects") }; }
const previews = [
  { title: "projectsPage.examples.livingRoom.title", category: "projectsPage.examples.livingRoom.category", description: "projectsPage.examples.livingRoom.description", image: "/images/sofa.jpg", imageAlt: "common.images.greenSofa" },
  { title: "projectsPage.examples.diningRoom.title", category: "furniture.categories.diningRoom", description: "projectsPage.examples.diningRoom.description", image: "/images/dining.jpg", imageAlt: "common.images.diningRoom" },
  { title: "projectsPage.examples.bedroom.title", category: "projectsPage.examples.bedroom.category", description: "projectsPage.examples.bedroom.description", image: "/images/bedroom.jpg", imageAlt: "common.images.naturalBedroom" },
  { title: "projectsPage.examples.readingCorner.title", category: "projectsPage.examples.readingCorner.category", description: "projectsPage.examples.readingCorner.description", image: "/images/chair.jpg", imageAlt: "common.images.softArmchair" },
  { title: "projectsPage.examples.interior.title", category: "projectsPage.examples.interior.category", description: "projectsPage.examples.interior.description", image: "/images/hero.jpg", imageAlt: "common.images.livingRoom" },
];
export default async function Realisations() {
  const t = await getTranslations();

  const preview = realisations.length === 0;
  return <div className="section page-section company-page references-page">
    <div className="page-heading"><p className="eyebrow">{t("projectsPage.eyebrow")}</p><h1>{t("projectsPage.title")}<br/><em>{t("footer.tagline")}</em></h1><p>{t("projectsPage.description")}</p><div className="references-jump"><a href="#projets">{t("projectsPage.projectsLink")}</a><a href="#clients">{t("projectsPage.clientsLink")}</a></div></div>
    <section id="projets" aria-labelledby="projects-title"><div className="company-heading"><h2 id="projects-title">{t("navigation.projects")}</h2>{preview && <p className="reference-preview-note">{t("projectsPage.previewNotice")}</p>}</div><RealisationsCarousel projects={preview ? previews : realisations} preview={preview}/></section>
    <section className="trusted-clients" id="clients" aria-labelledby="clients-title"><div className="company-heading"><h2 id="clients-title">{t("projectsPage.clients.title")}</h2>{clientReferences.length > 0 && <p>{t("projectsPage.clients.description")}</p>}</div><ul className="client-logo-grid">{clientReferences.length ? clientReferences.map(client=><li key={client.name}>{client.logo && <div className="client-logo"><Image src={client.logo} alt="" fill sizes="160px"/></div>}<span>{t(client.name)}</span></li>) : [1,2,3,4].map(index=><li key={index} className="client-placeholder"><Building2 size={30} aria-hidden="true"/><span>{t("projectsPage.clients.placeholder")}</span><small>{t("projectsPage.clients.placeholderDescription")}</small></li>)}</ul></section>
    <aside className="company-callout references-contact"><div><p className="eyebrow">{t("projectsPage.contact.eyebrow")}</p><h2>{t("projectsPage.contact.title")}</h2><p>{t("projectsPage.contact.description")}</p></div><Link className="pill dark" href="/contact">{t("common.actions.discussProject")} <ArrowUpRight size={18}/></Link></aside>
  </div>;
}

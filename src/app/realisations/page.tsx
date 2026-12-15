import type { Metadata } from "next";
import Image from "next/image";
import { RealisationsCarousel } from "@/features/references/realisations-carousel";
import Link from "next/link";
import { ArrowUpRight, Building2 } from "lucide-react";
import { realisations, clientReferences } from "@/features/references/data";

export const metadata: Metadata = { title: "Nos réalisations" };
const previews = [
  { title: "Un salon pour se retrouver", category: "Mobilier de salon", description: "Présentation du projet et des meubles réalisés à renseigner.", image: "/images/sofa.jpg", imageAlt: "Canapé vert dans un salon" },
  { title: "Une salle à manger conviviale", category: "Salle à manger", description: "Matériaux, finitions et détails de la réalisation à renseigner.", image: "/images/dining.jpg", imageAlt: "Table et chaises dans une salle à manger" },
  { title: "Une chambre tout en douceur", category: "Mobilier de chambre", description: "Besoins du client et aménagement réalisé à renseigner.", image: "/images/bedroom.jpg", imageAlt: "Chambre dans des tons naturels" },
  { title: "Un coin lecture accueillant", category: "Fauteuils et détente", description: "Exemple de présentation pour un espace lecture et son mobilier.", image: "/images/chair.jpg", imageAlt: "Fauteuil rembourré aux lignes douces" },
  { title: "Un intérieur lumineux", category: "Aménagement intérieur", description: "Exemple de présentation pour un ensemble de meubles dans un espace de vie.", image: "/images/hero.jpg", imageAlt: "Salon lumineux aux matières naturelles" },
];
export default function Realisations() {
  const preview = realisations.length === 0;
  return <div className="section page-section company-page references-page">
    <div className="page-heading"><p className="eyebrow">Nos références</p><h1>Des projets.<br/><em>Des espaces à vivre.</em></h1><p>Mobilier, fabrication sur commande et aménagement : un espace dédié aux projets réalisés pour nos clients.</p><div className="references-jump"><a href="#projets">Nos réalisations ↓</a><a href="#clients">Ils nous ont fait confiance ↓</a></div></div>
    <section id="projets" aria-labelledby="projects-title"><div className="company-heading"><h2 id="projects-title">Nos réalisations</h2>{preview && <p className="reference-preview-note">Aperçu de la galerie : les photos ci-dessous sont des illustrations, à remplacer par celles de nos réalisations.</p>}</div><RealisationsCarousel projects={preview ? previews : realisations} preview={preview}/></section>
    <section className="trusted-clients" id="clients" aria-labelledby="clients-title"><div className="company-heading"><h2 id="clients-title">Ils nous ont fait confiance</h2>{clientReferences.length > 0 && <p>Les entreprises qui nous ont confié leurs projets de mobilier et d’aménagement.</p>}</div><ul className="client-logo-grid">{clientReferences.length ? clientReferences.map(client=><li key={client.name}>{client.logo && <div className="client-logo"><Image src={client.logo} alt="" fill sizes="160px"/></div>}<span>{client.name}</span></li>) : [1,2,3,4].map(index=><li key={index} className="client-placeholder"><Building2 size={30} aria-hidden="true"/><span>Votre référence client</span><small>Nom et logo à ajouter</small></li>)}</ul></section>
    <aside className="company-callout references-contact"><div><p className="eyebrow">Et votre projet ?</p><h2>Donnons forme à vos idées.</h2><p>Un meuble ou un espace à aménager ? Partagez vos besoins avec nous.</p></div><Link className="pill dark" href="/contact">Parlons de votre projet <ArrowUpRight size={18}/></Link></aside>
  </div>;
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "À propos",
  description: "Découvrez Maison : mobilier pour la maison et les espaces de travail à Madagascar, vente de meubles et fabrication sur commande.",
};
const services = [
  { title: "Vente de meubles", image: "/images/sofa.jpg", alt: "Canapé vert dans un salon aux tons naturels", text: "Du salon à la chambre, découvrez des meubles pour vous retrouver, recevoir et vous reposer. Comparez les dimensions, les matières et les disponibilités pour faire votre choix.", href: "/catalogue", link: "Explorer le catalogue" },
  { title: "Fabrication sur commande", image: "/images/chair.jpg", alt: "Fauteuil rembourré aux formes enveloppantes", text: "Une dimension particulière, une finition ou une envie précise ? Définissons les caractéristiques de votre meuble, selon les possibilités techniques et le devis validé ensemble.", href: "/sur-commande", link: "Découvrir notre méthodologie" },
  { title: "Mobilier pour vos espaces", image: "/images/dining.jpg", alt: "Une table et ses chaises dans une salle à manger lumineuse", text: "Un logement à meubler ou un espace de travail à équiper : partons de vos usages et de vos contraintes pour étudier les meubles qui trouveront leur place.", href: "/contact", link: "Présenter un projet" },
];
export default function APropos() {
  return <div className="section page-section company-page about-page">
    <section className="about-hero" aria-labelledby="about-title">
      <div className="about-hero-copy"><p className="eyebrow">À propos de Maison · Madagascar</p><h1 id="about-title">Des meubles.<br/><em>Des lieux de vie.</em></h1><p>Un intérieur se construit autour de ce que vous y vivez. Maison vous accompagne dans le choix de meubles qui correspondent à votre espace, à vos envies et à votre quotidien.</p><Link href="/catalogue" className="pill dark">Découvrir notre catalogue <ArrowUpRight size={18}/></Link></div>
      <div className="about-hero-image"><Image src="/images/hero.jpg" alt="Un intérieur lumineux aménagé avec des meubles et des matières naturelles" fill preload sizes="(max-width: 800px) 90vw, 48vw"/><span>Imaginer. Choisir. Habiter.</span></div>
    </section>
    <section className="about-intro" aria-labelledby="qui-sommes-nous"><div><p className="eyebrow">Notre démarche</p><h2 id="qui-sommes-nous">Des envies aux meubles<br/>qui vous ressemblent.</h2><span className="about-section-label">Qui sommes-nous ?</span></div><div><p>Maison est une boutique de mobilier destinée aux logements et aux espaces de travail à Madagascar. Nous réunissons la vente de meubles disponibles et la fabrication sur commande pour répondre à différents besoins et rythmes de projet.</p><p>Notre point de départ, c’est votre façon de vivre l’espace. Dimensions, circulation, matières et finitions : chaque choix compte pour trouver un meuble aussi agréable à regarder qu’à utiliser.</p><p>Nous vous aidons à préciser votre demande et à définir les caractéristiques du meuble, le budget ainsi que les modalités de livraison avant de vous engager.</p></div></section>
    <section className="about-services" aria-labelledby="activites"><div className="company-heading"><p className="eyebrow">Nos services</p><h2 id="activites">Nos domaines d’activités</h2><p>Un meuble à choisir, une pièce à personnaliser ou un espace à équiper : découvrez comment préparer votre projet avec Maison.</p></div><div className="about-service-grid">{services.map((service,index)=><article key={service.title}><div className="about-service-image"><Image src={service.image} alt={service.alt} fill sizes="(max-width: 800px) 90vw, 30vw"/></div><div className="about-service-copy"><p className="eyebrow">0{index+1} / Notre offre</p><h3>{service.title}</h3><p>{service.text}</p><Link className="text-link" href={service.href}>{service.link} <ArrowUpRight size={18}/></Link></div></article>)}</div></section>
    <section className="about-contact" aria-labelledby="about-contact-title"><div><p className="eyebrow">Faisons connaissance</p><h2 id="about-contact-title">Votre projet commence<br/>par une conversation.</h2><p>Partagez vos idées, les dimensions de votre espace et votre budget. Préparons ensemble les prochaines étapes.</p><Link className="pill light" href="/contact">Parlons de votre intérieur <ArrowUpRight size={18}/></Link></div><div className="about-contact-image"><Image src="/images/bedroom.jpg" alt="Une chambre aménagée dans des tons doux et chaleureux" fill sizes="(max-width: 800px) 90vw, 40vw"/></div></section>
  </div>;
}

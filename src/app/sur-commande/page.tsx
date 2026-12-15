import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Sur commande" };
const steps = [
["Prise de contact avec le client", "Présentez vos besoins, vos dimensions, votre budget et le lieu de livraison. Notre page Contact vous aide à préparer cette première rencontre."],
["Validation des détails du projet", "Les dimensions, matériaux, finitions, prestations et délais sont précisés dans le devis avant votre validation."],
["Conception des plans et visuels 3D", "Les plans et, lorsque cette prestation est prévue au devis, les visuels 3D permettent de valider ensemble le résultat attendu avant fabrication."],
["Production des meubles", "La fabrication démarre après validation du projet et vérification de l’encaissement de l’acompte de 50 %. Les délais sont ceux convenus pour votre commande."],
["Livraison, installation et SAV", "La livraison et le montage sont organisés selon les prestations convenues. Le solde de 50 % est réglé à la livraison, après montage s’il est inclus, ou à réception auprès du transporteur en région. Le service après-vente suit les conditions de votre commande."]
];
export default function SurCommande(){return <section className="section page-section company-page">
<div className="page-heading"><p className="eyebrow">Un projet à votre mesure</p><h1>Votre intérieur.<br/><em>Votre meuble.</em></h1><p>Des besoins aux finitions, préparons un projet adapté à votre espace et à votre quotidien.</p><Link className="pill dark" href="/contact">Parlons de votre projet</Link></div>
<section aria-labelledby="methodologie"><div className="company-heading"><p className="eyebrow">Un parcours clair</p><h2 id="methodologie">Notre méthodologie</h2><p>Chaque étape précise les choix à valider, les prestations et les conditions de commande pour vous permettre d’avancer sereinement.</p></div>
<ol className="project-steps">{steps.map(([title,description],index)=><li key={title}><span className="project-step-number" aria-hidden="true">0{index+1}</span><div><h3>Étape {index+1} — {title}</h3><p>{description}</p></div></li>)}</ol></section>
<aside className="company-callout"><h2>Paiement et livraison</h2><p>Pour une réception en région, le solde est versé directement à l’entreprise par Mobile Money. Le transporteur ne l’encaisse pas pour notre compte.</p><div className="company-links"><Link className="text-link" href="/livraison-commandes">Consulter toutes les modalités →</Link><Link className="text-link" href="/commande">Préparer une commande →</Link></div></aside>
</section>;}

import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/features/contact/contact-form";
export const metadata:Metadata={title:"Contact"};
export default function Contact(){return <section className="section page-section"><div className="page-heading"><p className="eyebrow">Faisons connaissance</p><h1>Parlons de<br /><em>votre intérieur.</em></h1></div><div className="contact-layout"><div className="contact-copy"><h2>Une question, une envie ?</h2><p>Un meuble qui vous plaît, une dimension à préciser ou un projet à imaginer : préparez votre demande ici.</p><div className="contact-details"><p className="eyebrow">Nous trouver</p><p>Madagascar</p><p className="fineprint">Adresse du showroom, horaires et coordonnées à venir.</p></div><Link className="text-link" href="/livraison-commandes">Consulter les modalités de livraison →</Link></div><ContactForm/></div></section>;}

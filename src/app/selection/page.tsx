import Image from "next/image";
import type { Metadata } from "next";
import { products } from "@/features/catalog/data";
import { ProductCard } from "@/features/catalog/product-card";
export const metadata: Metadata = { title: "Notre sélection" };
export default function Selection() { return <><section className="selection-hero"><Image src="/images/dining.jpg" alt="Une salle à manger conviviale" fill sizes="100vw" priority/><div className="hero-shade"/><div><p className="eyebrow">Le regard Maison</p><h1>Bien ensemble.<br /><em>Tout naturellement.</em></h1><p>Des pièces à associer au gré de vos envies.</p></div></section><section className="section"><div className="section-heading"><div><p className="eyebrow">La sélection du moment</p><h2>Des formes qui se répondent.</h2></div></div><div className="product-grid">{products.map(p=><ProductCard key={p.slug} product={p}/>)}</div></section></>; }

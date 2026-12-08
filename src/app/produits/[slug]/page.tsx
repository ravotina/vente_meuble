import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { products, formatPrice } from "@/features/catalog/data";
import { AddToCart } from "@/features/cart/add-to-cart";
export function generateStaticParams() { return products.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{slug:string}> }): Promise<Metadata> { const {slug}=await params; return {title:products.find(p=>p.slug===slug)?.name ?? "Meuble introuvable"}; }
export default async function ProductPage({ params }: { params: Promise<{slug:string}> }) {
  const { slug } = await params; const product = products.find(p=>p.slug===slug); if(!product) notFound();
  return <section className="section"><nav className="breadcrumb" aria-label="Fil d’Ariane"><Link href="/catalogue">Catalogue</Link><span>/</span><span>{product.name}</span></nav><div className="product-detail"><div className="detail-photo"><Image src={product.image} alt={product.name + " — photo d’illustration"} fill priority sizes="(max-width: 760px) 100vw, 55vw"/></div><div className="detail-copy"><p className="eyebrow">{product.category} · Modèle de démonstration</p><h1>{product.name}</h1><p className="detail-price">{formatPrice(product.price)}</p><p>{product.description}</p><dl><div><dt>Dimensions indicatives</dt><dd>{product.dimensions}</dd></div><div><dt>Matière illustrative</dt><dd>{product.material}</dd></div><div><dt>Disponibilité simulée</dt><dd>{product.madeToOrder ? "Fabrication sur commande" : "En stock"}</dd></div></dl><AddToCart slug={slug}/><p className="fineprint">Photos, caractéristiques et prix illustratifs. Le délai réel et les options seront précisés avec le catalogue définitif.</p><Link className="text-link" href="/livraison-commandes">Livraison & modalités de commande →</Link></div></div></section>;
}

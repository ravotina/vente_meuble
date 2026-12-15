import { ProductDetailGallery } from "@/features/catalog/product-detail-gallery";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { products, formatPrice } from "@/features/catalog/data";
import { ProductRequest } from "@/features/catalog/product-request";
export function generateStaticParams() { return products.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{slug:string}> }): Promise<Metadata> { const {slug}=await params; return {title:products.find(p=>p.slug===slug)?.name ?? "Meuble introuvable"}; }
export default async function ProductPage({ params }: { params: Promise<{slug:string}> }) {
  const { slug } = await params; const product = products.find(p=>p.slug===slug); if(!product) notFound();
  return <section className="section"><nav className="breadcrumb" aria-label="Fil d’Ariane"><Link href="/catalogue">Catalogue</Link><span>/</span><span>{product.name}</span></nav><div className="product-detail"><ProductDetailGallery product={product}/><div className="detail-copy"><p className="eyebrow">{product.category} · Modèle de démonstration</p><h1>{product.name}</h1><p className="detail-price">{formatPrice(product.price)}</p><p>{product.description}</p><dl><div><dt>Dimensions indicatives</dt><dd>{product.dimensions}</dd></div><div><dt>Matière illustrative</dt><dd>{product.material}</dd></div><div><dt>Disponibilité simulée</dt><dd>{product.madeToOrder ? "Fabrication sur commande" : "En stock"}</dd></div></dl><ProductRequest key={slug} productName={product.name}/><p className="fineprint">Photos, caractéristiques et prix illustratifs. Le délai réel et les options seront précisés avec le catalogue définitif.</p><Link className="text-link" href="/livraison-commandes">Livraison & modalités de commande →</Link></div></div></section>;
}

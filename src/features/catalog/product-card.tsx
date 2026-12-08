import Image from "next/image";
import { FavoriteButton } from "./favorite-button";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatPrice, type Product } from "./data";
export function ProductCard({ product, listing = false }: { product: Product; listing?: boolean }) {
  return <article className="product-card"><div className="product-visual"><Link href={`/produits/${product.slug}`} className="product-photo"><Image src={product.image} alt={`Illustration du modèle ${product.name}`} fill sizes="(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 33vw" /><span className="product-tag">{product.madeToOrder ? "Sur commande" : "Exemple en stock"}</span><span className="product-arrow"><ArrowUpRight size={20} /></span></Link><FavoriteButton slug={product.slug} name={product.name}/></div><div className="product-info"><div>{listing && <p className="listing-product-status">{product.madeToOrder ? "Fabrication sur commande" : "Disponible — démonstration"}</p>}<p className="eyebrow">{product.category}</p><h3><Link href={`/produits/${product.slug}`}>{product.name}</Link></h3>{listing && <p className="listing-product-description">{product.material}<br/>{product.dimensions}</p>}</div><p>{formatPrice(product.price)}</p></div></article>;
}

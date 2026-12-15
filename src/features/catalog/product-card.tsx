import { ProductGallery } from "./product-gallery";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { formatPrice, type Product } from "./data";
export function ProductCard({ product, listing = false }: { product: Product; listing?: boolean }) {
  return <article className="product-card"><div className="product-visual"><ProductGallery product={product}/></div><div className="product-info"><div>{listing && <p className="listing-product-status">{product.madeToOrder ? "Fabrication sur commande" : "Disponible — démonstration"}</p>}<p className="eyebrow">{product.category}</p><h3><Link href={`/produits/${product.slug}`}>{product.name}</Link></h3>{listing && <p className="listing-product-description">{product.material}<br/>{product.dimensions}</p>}</div>{!listing && <p>{formatPrice(product.price)}</p>}</div><Button nativeButton={false} render={<Link href={`/contact?produit=${encodeURIComponent(product.slug)}#demande-devis`}/>} className="product-quote-button" variant="outline">Demander un devis</Button></article>;
}

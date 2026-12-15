import Link from "next/link";
import { FooterSocialLinks, WhatsAppContact } from "@/components/social-links";
import { ArrowUpRight } from "lucide-react";
export function StoreFooter() {
  return <footer className="store-footer">
    <div className="footer-top"><div><Link className="wordmark" href="/">maison<span>.</span></Link><p>Des espaces à vivre.<br />Des histoires à partager.</p><span className="eyebrow">Madagascar · Prix en ariary</span><FooterSocialLinks/></div>
      <div><h2>Explorer</h2><Link href="/catalogue">Tous les meubles</Link><Link href="/selection">Notre sélection</Link><Link href="/realisations">Nos réalisations</Link><Link href="/a-propos">À propos</Link><Link href="/panier">Mon panier</Link></div>
      <div><h2>Vous accompagner</h2><Link href="/sur-commande">Sur commande</Link><Link href="/livraison-commandes">Livraison & commandes</Link><Link href="/contact">Nous contacter</Link><Link href="/commande">Préparer une commande</Link></div>
      <div className="footer-invite"><h2>Un intérieur qui vous ressemble.</h2><Link href="/catalogue" className="text-link">Trouver votre inspiration <ArrowUpRight size={18} /></Link></div>
    </div><div className="footer-bottom"><span>© {new Date().getFullYear()} Maison · Maquette de boutique</span><span>Paiement réel et comptes clients bientôt disponibles.</span></div>
  <WhatsAppContact floating/></footer>;
}

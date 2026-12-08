"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Armchair, ArrowRight, Heart, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { useCart } from "@/features/cart/cart-provider";
import { furnitureCategories, furnitureColumns } from "@/features/catalog/furniture-categories";
import { useFavorites } from "@/features/catalog/use-favorites";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const navigation = [
  { label: "Accueil", href: "/" },
  { label: "Catalogue", href: "/catalogue" },
  { label: "Notre sélection", href: "/selection" },
  { label: "Commande", href: "/commande" },
  { label: "Livraison", href: "/livraison-commandes" },
  { label: "Contact", href: "/contact" },
];
function furnitureCategoryPanelId(name: string) {
  return `furniture-category-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}
export function StoreHeader() {
  const path = usePathname();
  const [active, setActive] = useState<number | null>(null);
  const [expandedFurnitureCategory, setExpandedFurnitureCategory] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const header = useRef<HTMLElement>(null);
  const { items } = useCart();
  const { favorites } = useFavorites();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  useEffect(() => {
    if (active === null && !mobile) return;
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (active !== null) header.current?.querySelector<HTMLAnchorElement>(`[data-menu-index="${active}"]`)?.focus();
      else header.current?.querySelector<HTMLButtonElement>(".retail-menu-toggle")?.focus();
      setActive(null);
      setExpandedFurnitureCategory(null);
      setMobile(false);
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [active, mobile]);
  function close() { setActive(null); setExpandedFurnitureCategory(null); setMobile(false); }
  function escape() {
    if (active !== null) header.current?.querySelector<HTMLAnchorElement>(`[data-menu-index="${active}"]`)?.focus();
    else header.current?.querySelector<HTMLButtonElement>(".retail-menu-toggle")?.focus();
    close();
  }
  return <>
    <header ref={header} className="retail-header" onMouseLeave={() => { setActive(null); setExpandedFurnitureCategory(null); }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}>
      <div className="retail-utility"><Link href="/" className="retail-signature" aria-label="Maison, accueil" onClick={close}><Armchair size={23}/><span>Maison · Madagascar</span></Link><nav aria-label="Liens utiles"><Link href="/contact" onClick={close}>Trouver un magasin</Link><Link href="/livraison-commandes" onClick={close}>Aide</Link><Link href="/compte?mode=inscription" onClick={close}>Rejoins-nous</Link><Link href="/compte" onClick={close}>S’identifier</Link></nav></div>
      <div className="retail-main"><Link href="/" className="wordmark" aria-label="Maison, accueil" onClick={close} onFocus={() => setActive(null)}>maison<span>.</span></Link>
        <nav className="retail-nav" aria-label="Navigation principale">{navigation.map((item, index) => <Link href={item.href} key={item.label} data-menu-index={index} className={active === index ? "is-open" : undefined} aria-current={path === item.href ? "page" : undefined} aria-expanded={index === 1 ? active === 1 : undefined} aria-controls={index === 1 ? "furniture-megamenu" : undefined} onMouseEnter={() => { setActive(index === 1 ? 1 : null); if (index === 1) setExpandedFurnitureCategory(null); }} onFocus={() => { if (index !== 1) setActive(null); }} onClick={close} onKeyDown={e => { if (index === 1 && e.key === "ArrowDown") { e.preventDefault(); setActive(1); setExpandedFurnitureCategory(null); requestAnimationFrame(() => document.getElementById("furniture-megamenu")?.querySelector<HTMLAnchorElement>("a")?.focus()); } }}>{item.label}</Link>)}</nav>
        <div className="retail-actions" onMouseEnter={() => setActive(null)} onFocus={() => setActive(null)}>
          <form className="retail-search" action="/catalogue" role="search" onSubmit={close}><Button variant="ghost" size="icon" type="submit" aria-label="Lancer la recherche"><Search size={22}/></Button><Input type="search" name="q" aria-label="Rechercher un meuble" placeholder="Rechercher" maxLength={100}/></form>
          <Link className="retail-icon retail-mobile-search" href="/catalogue" aria-label="Rechercher un meuble" onClick={close}><Search/></Link>
          <Link className="retail-icon retail-account-mobile" href="/compte" aria-label="Mon compte" onClick={close}><UserRound/></Link>
          <Link className="retail-icon retail-favorites-link" href="/favoris" aria-label={`Favoris, ${favorites.length} meuble(s)`} onClick={close}><Heart/>{favorites.length>0 && <span>{favorites.length}</span>}</Link>
          <Link className="retail-icon" href="/panier" aria-label={`Panier, ${count} article(s)`} onClick={close}><ShoppingBag/>{count>0 && <span>{count}</span>}</Link>
          <Button variant="ghost" size="icon" className="retail-icon retail-menu-toggle" type="button" aria-label={mobile ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={mobile} aria-controls="retail-mobile-menu" onClick={() => setMobile(!mobile)}>{mobile ? <X/> : <Menu/>}</Button>
        </div>
      </div>
      {active !== null && <div className="retail-mega" id="furniture-megamenu"><div className="retail-mega-heading"><Link href={navigation[active].href} onClick={close}>Tout le catalogue <ArrowRight size={17}/></Link><Button variant="ghost" size="icon" type="button" className="retail-icon" aria-label="Fermer les catégories" onClick={escape}><X size={18}/></Button></div><div className="retail-mega-grid">{furnitureColumns.map(column=><div className="retail-mega-column" key={column[0].name}>{column.map(category=>{const panelId=furnitureCategoryPanelId(category.name);const expanded=expandedFurnitureCategory===category.name;return <section key={category.name}><h2><Button variant="ghost" type="button" className="retail-mega-category-toggle" aria-expanded={expanded} aria-controls={panelId} onClick={()=>setExpandedFurnitureCategory(expanded?null:category.name)}>{category.name}</Button></h2>{expanded && <div className="retail-mega-subcategories" id={panelId}>{category.items.map(item=><Link key={item} href={category.href} onClick={close}>{item}</Link>)}</div>}</section>})}</div>)}</div></div>}
      {mobile && <nav id="retail-mobile-menu" className="retail-mobile-panel" aria-label="Menu mobile">
        <form action="/catalogue" role="search" className="retail-search" onSubmit={close}><Button variant="ghost" size="icon" type="submit" aria-label="Lancer la recherche"><Search size={20}/></Button><Input name="q" type="search" placeholder="Rechercher un meuble" aria-label="Rechercher dans le menu mobile" maxLength={100}/></form>
        {navigation.map(item=>item.label==="Catalogue"
          ? <Accordion key={item.label} className="retail-mobile-catalog">
              <AccordionItem value="catalog" className="retail-mobile-catalog-item">
                <AccordionTrigger className="retail-mobile-catalog-trigger">Catalogue</AccordionTrigger>
                <AccordionContent className="retail-mobile-catalog-content">
                  <Link className="retail-mobile-catalog-all" href={item.href} onClick={close}>Tout le catalogue <ArrowRight size={17}/></Link>
                  <Accordion multiple className="retail-mobile-category-list">
                    {furnitureCategories.map(category=><AccordionItem key={category.name} value={category.name} className="retail-mobile-category-item">
                      <AccordionTrigger className="retail-mobile-category-trigger">{category.name}</AccordionTrigger>
                      <AccordionContent className="retail-mobile-category-content">
                        {category.items.map(subcategory=><Link key={subcategory} href={category.href} onClick={close}>{subcategory}</Link>)}
                      </AccordionContent>
                    </AccordionItem>)}
                  </Accordion>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          : <Link href={item.href} key={item.label} onClick={close}>{item.label}<ArrowRight size={17}/></Link>)}
        {[["Mes favoris","/favoris"],["Trouver un magasin","/contact"],["Aide","/livraison-commandes"],["Rejoins-nous","/compte?mode=inscription"],["Mon compte","/compte"]].map(([label,href])=><Link key={href} href={href} onClick={close} aria-current={path===href ? "page" : undefined}>{label}</Link>)}
      </nav>}
    </header>
    {active !== null && <Button variant="ghost" type="button" className="retail-backdrop" tabIndex={-1} aria-label="Fermer le menu" onClick={close}/>}
    <div className="demo-note">Collection de démonstration · produits, photos et prix illustratifs · aucun achat réel</div>
  </>;
}

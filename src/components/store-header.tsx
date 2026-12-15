"use client";
import { useTranslations } from "@/i18n/provider";

import Link from "next/link";
import { WhatsAppContact } from "@/components/social-links";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, UserRound, X } from "lucide-react";
import { furnitureCategories, furnitureColumns } from "@/features/catalog/furniture-categories";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/language-switcher";

const navigation = [
  { label: "navigation.home", href: "/" },
  { label: "navigation.about", href: "/a-propos" },
  { label: "navigation.catalog", href: "/catalogue" },
  { label: "navigation.projects", href: "/realisations" },
  { label: "navigation.contact", href: "/contact" },
];
function furnitureCategoryPanelId(name: string) {
  return `furniture-category-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}
export function StoreHeader() {
  const t = useTranslations();

  const path = usePathname();
  const [active, setActive] = useState<number | null>(null);
  const [expandedFurnitureCategory, setExpandedFurnitureCategory] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const header = useRef<HTMLElement>(null);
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
      <div className="retail-main"><Link href="/" className="wordmark" aria-label={t("navigation.homeLabel")} onClick={close} onFocus={() => setActive(null)}>{t("common.brand")}<span>.</span></Link>
        <nav className="retail-nav" aria-label={t("navigation.label")}>{navigation.map((item, index) => <Link href={item.href} key={item.label} data-menu-index={index} className={active === index ? "is-open" : undefined} aria-current={path === item.href ? "page" : undefined} aria-expanded={item.href === "/catalogue" ? active === index : undefined} aria-controls={item.href === "/catalogue" ? "furniture-megamenu" : undefined} onMouseEnter={() => { setActive(item.href === "/catalogue" ? index : null); if (item.href === "/catalogue") setExpandedFurnitureCategory(null); }} onFocus={() => { if (item.href !== "/catalogue") setActive(null); }} onClick={close} onKeyDown={e => { if (item.href === "/catalogue" && e.key === "ArrowDown") { e.preventDefault(); setActive(index); setExpandedFurnitureCategory(null); requestAnimationFrame(() => document.getElementById("furniture-megamenu")?.querySelector<HTMLAnchorElement>("a")?.focus()); } }}>{t(item.label)}</Link>)}</nav>
        <div className="retail-actions" onMouseEnter={() => setActive(null)} onFocus={() => setActive(null)}>
          <LanguageSwitcher />
          <WhatsAppContact showNumber/>
          <Link className="retail-icon retail-account-mobile" href="/compte" aria-label={t("navigation.account")} onClick={close}><UserRound/></Link>
          <Button variant="ghost" size="icon" className="retail-icon retail-menu-toggle" type="button" aria-label={mobile ? t("navigation.closeMenu") : t("navigation.openMenu")} aria-expanded={mobile} aria-controls="retail-mobile-menu" onClick={() => setMobile(!mobile)}>{mobile ? <X/> : <Menu/>}</Button>
        </div>
      </div>
      {active !== null && <div className="retail-mega" id="furniture-megamenu"><div className="retail-mega-heading"><Link href={navigation[active].href} onClick={close}>{t("navigation.allCatalog")} <ArrowRight size={17}/></Link><Button variant="ghost" size="icon" type="button" className="retail-icon" aria-label={t("navigation.closeCategories")} onClick={escape}><X size={18}/></Button></div><div className="retail-mega-grid">{furnitureColumns.map(column=><div className="retail-mega-column" key={column[0].name}>{column.map(category=>{const panelId=furnitureCategoryPanelId(category.name);const expanded=expandedFurnitureCategory===category.name;return <section key={category.name}><h2><Button variant="ghost" type="button" className="retail-mega-category-toggle" aria-expanded={expanded} aria-controls={panelId} onClick={()=>setExpandedFurnitureCategory(expanded?null:category.name)}>{t(category.name)}</Button></h2>{expanded && <div className="retail-mega-subcategories" id={panelId}>{category.items.map(item=><Link key={item} href={category.href} onClick={close}>{t(item)}</Link>)}</div>}</section>})}</div>)}</div></div>}
      {mobile && <nav id="retail-mobile-menu" className="retail-mobile-panel" aria-label={t("navigation.mobileMenu")}>
        {navigation.map(item=>item.href==="/catalogue"
          ? <Accordion key={item.label} className="retail-mobile-catalog">
              <AccordionItem value="catalog" className="retail-mobile-catalog-item">
                <AccordionTrigger className="retail-mobile-catalog-trigger">{t("navigation.catalog")}</AccordionTrigger>
                <AccordionContent className="retail-mobile-catalog-content">
                  <Link className="retail-mobile-catalog-all" href={item.href} onClick={close}>{t("navigation.allCatalog")} <ArrowRight size={17}/></Link>
                  <Accordion multiple className="retail-mobile-category-list">
                    {furnitureCategories.map(category=><AccordionItem key={category.name} value={category.name} className="retail-mobile-category-item">
                      <AccordionTrigger className="retail-mobile-category-trigger">{t(category.name)}</AccordionTrigger>
                      <AccordionContent className="retail-mobile-category-content">
                        {category.items.map(subcategory=><Link key={subcategory} href={category.href} onClick={close}>{t(subcategory)}</Link>)}
                      </AccordionContent>
                    </AccordionItem>)}
                  </Accordion>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          : <Link href={item.href} key={item.label} onClick={close}>{t(item.label)}<ArrowRight size={17}/></Link>)}
        <WhatsAppContact/>
        {[["navigation.findStore","/contact"],["navigation.help","/livraison-commandes"],["navigation.join","/compte?mode=inscription"],["navigation.account","/compte"]].map(([label,href])=><Link key={href} href={href} onClick={close} aria-current={path===href ? "page" : undefined}>{t(label)}</Link>)}
      </nav>}
    </header>
    {active !== null && <Button variant="ghost" type="button" className="retail-backdrop" tabIndex={-1} aria-label={t("navigation.closeMenu")} onClick={close}/>}
  </>;
}

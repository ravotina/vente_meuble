"use client";
import { useTranslations } from "@/i18n/provider";

import Link from "next/link";
import { WhatsAppContact } from "@/components/social-links";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, UserRound, X } from "lucide-react";
import { useCatalog } from "@/features/catalog/provider";
import { catalogGroups } from "@/features/catalog/furniture-categories";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Skeleton } from "@/components/ui/skeleton";

const navigation = [
  { label: "navigation.home", href: "/" },
  { label: "navigation.about", href: "/a-propos" },
  { label: "navigation.catalog", href: "/catalogue" },
  { label: "navigation.projects", href: "/realisations" },
  { label: "navigation.contact", href: "/contact" },
];
export function StoreHeader({ loading = false }: { loading?: boolean }) {
  const { categories } = useCatalog();
  const furnitureCategories = catalogGroups(categories);
  const furnitureColumns = Array.from({ length: Math.min(5, categories.length) }, (_, index) => furnitureCategories.filter((_, i) => i % 5 === index));
  const t = useTranslations();

  const path = usePathname();
  const [active, setActive] = useState<number | null>(null);
  const [mobile, setMobile] = useState(false);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (active === null && !mobile) return;
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (active !== null) header.current?.querySelector<HTMLAnchorElement>(`[data-menu-index="${active}"]`)?.focus();
      else header.current?.querySelector<HTMLButtonElement>(".retail-menu-toggle")?.focus();
      setActive(null);
      setMobile(false);
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [active, mobile]);
  function close() { setActive(null); setMobile(false); }
  function escape() {
    if (active !== null) header.current?.querySelector<HTMLAnchorElement>(`[data-menu-index="${active}"]`)?.focus();
    else header.current?.querySelector<HTMLButtonElement>(".retail-menu-toggle")?.focus();
    close();
  }
  return <>
    <header ref={header} className="retail-header" onMouseLeave={() => { setActive(null); }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}>
      <div className="retail-main"><Link href="/" className="wordmark" aria-label={t("navigation.homeLabel")} onClick={close} onFocus={() => setActive(null)}>{t("common.brand")}<span>.</span></Link>
        <nav className="retail-nav" aria-label={t("navigation.label")}>{navigation.map((item, index) => <Link href={item.href} key={item.label} data-menu-index={index} className={active === index ? "is-open" : undefined} aria-current={path === item.href ? "page" : undefined} aria-expanded={item.href === "/catalogue" ? active === index : undefined} aria-controls={item.href === "/catalogue" ? "furniture-megamenu" : undefined} onMouseEnter={() => { setActive(item.href === "/catalogue" ? index : null); }} onFocus={() => { if (item.href !== "/catalogue") setActive(null); }} onClick={close} onKeyDown={e => { if (item.href === "/catalogue" && e.key === "ArrowDown") { e.preventDefault(); setActive(index); requestAnimationFrame(() => document.getElementById("furniture-megamenu")?.querySelector<HTMLAnchorElement>("a")?.focus()); } }}>{t(item.label)}</Link>)}</nav>
        <div className="retail-actions" onMouseEnter={() => setActive(null)} onFocus={() => setActive(null)}>
          <LanguageSwitcher />
          <WhatsAppContact showNumber/>
          <Link className="retail-icon retail-account-mobile" href="/compte" aria-label={t("navigation.account")} onClick={close}><UserRound/></Link>
          <Button variant="ghost" size="icon" className="retail-icon retail-menu-toggle" type="button" aria-label={mobile ? t("navigation.closeMenu") : t("navigation.openMenu")} aria-expanded={mobile} aria-controls="retail-mobile-menu" onClick={() => setMobile(!mobile)}>{mobile ? <X/> : <Menu/>}</Button>
        </div>
      </div>
      {active !== null && <div className="retail-mega" id="furniture-megamenu"><div className="retail-mega-heading"><Link href={navigation[active].href} onClick={close}>{t("navigation.allCatalog")} <ArrowRight size={17}/></Link><Button variant="ghost" size="icon" type="button" className="retail-icon" aria-label={t("navigation.closeCategories")} onClick={escape}><X size={18}/></Button></div><div className="retail-mega-grid">{loading && <CategorySkeleton />}{furnitureColumns.map(column=><div className="retail-mega-column" key={column[0].name}>{column.map(category=><section key={category.name}><h2><Link href={category.href} onClick={close}>{category.name}</Link></h2></section>)}</div>)}</div></div>}
      {mobile && <nav id="retail-mobile-menu" className="retail-mobile-panel" aria-label={t("navigation.mobileMenu")}>
        {navigation.map(item=>item.href==="/catalogue"
          ? <Accordion key={item.label} className="retail-mobile-catalog">
              <AccordionItem value="catalog" className="retail-mobile-catalog-item">
                <AccordionTrigger className="retail-mobile-catalog-trigger">{t("navigation.catalog")}</AccordionTrigger>
                <AccordionContent className="retail-mobile-catalog-content">
                  <Link className="retail-mobile-catalog-all" href={item.href} onClick={close}>{t("navigation.allCatalog")} <ArrowRight size={17}/></Link>
                  <Accordion multiple className="retail-mobile-category-list">
                    {loading && <CategorySkeleton />}
                    {furnitureCategories.map(category=><Link key={category.name} className="retail-mobile-catalog-all" href={category.href} onClick={close}>{category.name}<ArrowRight size={17}/></Link>)}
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

function CategorySkeleton() {
  return <div role="status" aria-label="Chargement des catégories" className="space-y-3 p-4">
    <Skeleton className="h-4 w-40" /><Skeleton className="h-4 w-32" /><Skeleton className="h-4 w-36" />
  </div>;
}

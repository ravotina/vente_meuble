"use client";
import { useTranslations } from "@/i18n/provider";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useCatalog } from "@/features/catalog/provider";
import { catalogGroups } from "./furniture-categories";
import { CatalogSkeleton } from "./catalog-skeleton";
import { ProductCard } from "./product-card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

function subscribeViewport(callback: () => void) {
  const media = window.matchMedia("(max-width: 800px)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
function mobileSnapshot() { return window.matchMedia("(max-width: 800px)").matches; }
function serverSnapshot() { return false; }
type Props = { loading?: boolean; initialQuery?: string; initialCategory?: string; initialAvailability?: string };
const priceRanges = [
  { value: "all", label: "catalog.price.all", min: 0, max: Infinity },
  { value: "under-million", label: "catalog.price.underMillion", min: 0, max: 999999 },
  { value: "one-two", label: "catalog.price.oneToTwoMillion", min: 1000000, max: 2000000 },
  { value: "over-two", label: "catalog.price.overTwoMillion", min: 2000001, max: Infinity },
];
function categoryFilterValue(href: string) {
  return new URLSearchParams(href.split("?")[1]).get("categorie") ?? "Tous";
}
function categorySubmenuId(name: string) {
  return `listing-subcategories-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export function CatalogView({ initialQuery = "", initialCategory = "Tous", initialAvailability = "all", loading = false }: Props) {
  const { products, categories: databaseCategories, materials: databaseMaterials } = useCatalog();
  const furnitureCategories = catalogGroups(databaseCategories);
  const t = useTranslations();

  const [category, setCategory] = useState(initialCategory);
  const [selectedFurnitureCategory, setSelectedFurnitureCategory] = useState(
    furnitureCategories.find(group => categoryFilterValue(group.href) === initialCategory)?.name ?? null
  );
  const [activeCategoryMenu, setActiveCategoryMenu] = useState<string | null>(null);
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState("selection");
  const [availability, setAvailability] = useState(initialAvailability);
  const [price, setPrice] = useState("all");
  const [materials, setMaterials] = useState<string[]>([]);
  const mobile = useSyncExternalStore(subscribeViewport, mobileSnapshot, serverSnapshot);
  const [filtersOverride, setFiltersVisible] = useState<boolean | null>(null);
  const filtersVisible = filtersOverride ?? !mobile;
  const activeCategoryGroups = activeCategoryMenu
    ? furnitureCategories.filter(group => group.name === activeCategoryMenu)
    : [];
  const normalized = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const range = priceRanges.find(r => r.value === price)!;
  const filtered = products.filter(p =>
    (category === "Tous" || p.categories.includes(category)) &&
    normalized([p.searchText, p.name, p.material].join(" ")).includes(normalized(query.trim())) &&
    (availability === "all" || p.madeToOrder === (availability === "order")) &&
    p.price >= range.min && p.price <= range.max &&
    (!materials.length || materials.some(material => p.materialTags.includes(material)))
  );
  if (sort !== "selection") filtered.sort((a,b) => sort === "asc" ? a.price-b.price : b.price-a.price);
  const activeCount = Number(category !== "Tous") + Number(availability !== "all") + Number(price !== "all") + materials.length + Number(Boolean(query));
  function selectFurnitureCategory(name: string | null) {
    const selected = furnitureCategories.find(group => group.name === name);
    setSelectedFurnitureCategory(selected?.name ?? null);
    setCategory(selected ? categoryFilterValue(selected.href) : "Tous");
    setActiveCategoryMenu(null);
  }
  function reset() { selectFurnitureCategory(null); setQuery(""); setAvailability("all"); setPrice("all"); setMaterials([]); }
  return <div className="listing-page">
    <div className="listing-promo"><span>{t("catalog.promo.description")}</span><Link href="/livraison-commandes">{t("catalog.promo.cta")}</Link></div>
    <section className="listing-container" aria-label={t("catalog.label")}>
      <div className="listing-sticky"><div className="listing-toolbar"><h1>{category === "Tous" ? t("catalog.allFurniture") : category} <span aria-live="polite">({loading ? "?" : filtered.length})</span></h1><div className="listing-controls">
        <Button variant="ghost" className="filter-toggle" type="button" aria-expanded={filtersVisible} aria-controls="catalog-filters" onClick={()=>setFiltersVisible(!filtersVisible)}>{filtersVisible ? t("catalog.filters.hide") : t("catalog.filters.show")}<SlidersHorizontal size={20}/></Button>
        <div className="listing-sort"><span className="sr-only">{t("catalog.sort.label")}</span><Select items={{ selection: t("catalog.sort.selection"), asc: t("catalog.sort.ascending"), desc: t("catalog.sort.descending") }} value={sort} onValueChange={value=>setSort(value ?? "selection")}><SelectTrigger aria-label={t("catalog.sort.label")} className="catalog-select-trigger"><SelectValue/></SelectTrigger><SelectContent className="catalog-select-content"><SelectItem value="selection">{t("catalog.sort.selection")}</SelectItem><SelectItem value="asc">{t("catalog.sort.ascending")}</SelectItem><SelectItem value="desc">{t("catalog.sort.descending")}</SelectItem></SelectContent></Select></div>
      </div></div>
      <div className="listing-mobile-category-menu" onMouseLeave={()=>setActiveCategoryMenu(null)} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))setActiveCategoryMenu(null);}}>
        <div className="listing-mobile-categories" aria-label={t("catalog.mobile.categories")}>
          <Button variant="ghost" type="button" aria-pressed={selectedFurnitureCategory===null} onMouseEnter={()=>setActiveCategoryMenu(null)} onFocus={()=>setActiveCategoryMenu(null)} onClick={()=>selectFurnitureCategory(null)}>{t("catalog.allFurniture")}</Button>
          {furnitureCategories.map(group=><Button variant="ghost" type="button" key={group.name} aria-pressed={selectedFurnitureCategory===group.name} aria-expanded={activeCategoryMenu===group.name} onMouseEnter={()=>setActiveCategoryMenu(group.name)} onFocus={()=>setActiveCategoryMenu(group.name)} onClick={()=>{setSelectedFurnitureCategory(group.name);setCategory(categoryFilterValue(group.href));setActiveCategoryMenu(activeCategoryMenu===group.name?null:group.name);}}>{group.name}</Button>)}
        </div>
        {activeCategoryGroups.length>0 && <nav className="listing-category-submenu" aria-label={t("catalog.subcategoriesLabel", { name: t(activeCategoryMenu ?? "") })}>
          {activeCategoryGroups.map(group=><section key={group.name}>
            <h2>{t(group.name)}</h2>
            <ul>{group.items.map(item=><li key={item}><Link href={group.href} onClick={()=>setActiveCategoryMenu(null)}>{item}</Link></li>)}</ul>
          </section>)}
        </nav>}
      </div>
      <div className="listing-mobile-filters" aria-label={t("catalog.mobile.filters")}>
        <div className="mobile-filter-pill"><span className="sr-only">{t("catalog.mobile.sort")}</span><Select items={{ selection: t("catalog.sort.selection"), asc: t("catalog.sort.ascending"), desc: t("catalog.sort.descending") }} value={sort} onValueChange={value=>setSort(value ?? "selection")}><SelectTrigger aria-label={t("catalog.mobile.sort")} className="mobile-catalog-select"><SelectValue/></SelectTrigger><SelectContent className="catalog-select-content"><SelectItem value="selection">{t("catalog.sort.placeholder")}</SelectItem><SelectItem value="asc">{t("catalog.sort.ascending")}</SelectItem><SelectItem value="desc">{t("catalog.sort.descending")}</SelectItem></SelectContent></Select></div>
        <div className="mobile-filter-pill"><span className="sr-only">{t("catalog.mobile.availability")}</span><Select items={{ all: t("catalog.filters.availability"), stock: t("common.availability.inStock"), order: t("navigation.customOrder") }} value={availability} onValueChange={value=>setAvailability(value ?? "all")}><SelectTrigger aria-label={t("catalog.mobile.availability")} className="mobile-catalog-select"><SelectValue/></SelectTrigger><SelectContent className="catalog-select-content"><SelectItem value="all">{t("catalog.filters.availability")}</SelectItem><SelectItem value="stock">{t("common.availability.inStock")}</SelectItem><SelectItem value="order">{t("navigation.customOrder")}</SelectItem></SelectContent></Select></div>
        <div className="mobile-filter-pill"><span className="sr-only">{t("catalog.mobile.budget")}</span><Select items={priceRanges.map(range => ({ value: range.value, label: t(range.label) }))} value={price} onValueChange={value=>setPrice(value ?? "all")}><SelectTrigger aria-label={t("catalog.mobile.budget")} className="mobile-catalog-select"><SelectValue/></SelectTrigger><SelectContent className="catalog-select-content">{priceRanges.map(r=><SelectItem key={r.value} value={r.value}>{r.value==="all" ? t("catalog.filters.price") : t(r.label)}</SelectItem>)}</SelectContent></Select></div>
        <Button variant="outline" className="mobile-filter-pill" type="button" aria-expanded={filtersVisible} aria-controls="catalog-filters" onClick={()=>setFiltersVisible(!filtersVisible)}>{t("catalog.filters.all")} <SlidersHorizontal size={16}/></Button>
      </div>
      </div>
      {activeCount>0 && <div className="listing-active"><span>{t(activeCount > 1 ? "catalog.filters.activePlural" : "catalog.filters.activeSingular", { count: activeCount })}</span><Button variant="link" size="sm" type="button" onClick={reset}>{t("catalog.filters.clear")} <X size={15}/></Button>{query && <span>{t("catalog.search.resultPrefix")} {query} »</span>}</div>}
      <div className={`listing-layout ${filtersVisible ? "" : "without-filters"}`}>
        {filtersVisible && <aside className="listing-sidebar" id="catalog-filters" aria-label={t("catalog.filters.label")}>
          <Label className="listing-search"><Search size={18}/><Input aria-label={t("catalog.search.label")} value={query} onChange={e=>setQuery(e.target.value)} placeholder={t("catalog.search.placeholder")} maxLength={100}/></Label>
          <nav className="listing-categories" aria-label={t("catalog.categoriesLabel")}>
            <Button variant="ghost" type="button" aria-pressed={selectedFurnitureCategory===null} onClick={()=>selectFurnitureCategory(null)}>{t("catalog.allFurniture")}</Button>
            {furnitureCategories.map(group=>{
              const expanded=activeCategoryMenu===group.name;
              const submenuId=categorySubmenuId(group.name);
              return <div className="listing-category-option" key={group.name}>
                <Button variant="ghost" type="button" aria-pressed={selectedFurnitureCategory===group.name} aria-expanded={expanded} aria-controls={submenuId} onClick={()=>{
                  selectFurnitureCategory(group.name);
                  setActiveCategoryMenu(expanded?null:group.name);
                }}>{t(group.name)}</Button>
                {expanded && <div className="listing-sidebar-subcategories" id={submenuId}>
                  {group.items.map(item=><Link key={item} href={group.href} onClick={()=>setActiveCategoryMenu(null)}>{t(item)}</Link>)}
                </div>}
              </div>;
            })}
          </nav>
          <Accordion multiple defaultValue={["availability","price"]} className="listing-filter-accordion">
            <AccordionItem value="availability" className="listing-filter-group"><AccordionTrigger className="listing-filter-trigger">{t("catalog.filters.availability")}</AccordionTrigger><AccordionContent className="listing-filter-content"><RadioGroup aria-label={t("catalog.filters.availability")} value={availability} onValueChange={value=>setAvailability(value ?? "all")} className="listing-filter-options">{[["all","common.allOptions"],["stock","common.availability.inStock"],["order","navigation.customOrder"]].map(([value,label])=><Label className="listing-filter-choice" key={value}><RadioGroupItem value={value} className="catalog-radio"/>{t(label)}</Label>)}</RadioGroup></AccordionContent></AccordionItem>
            <AccordionItem value="price" className="listing-filter-group"><AccordionTrigger className="listing-filter-trigger">{t("catalog.filters.price")}</AccordionTrigger><AccordionContent className="listing-filter-content"><RadioGroup aria-label={t("catalog.price.label")} value={price} onValueChange={value=>setPrice(value ?? "all")} className="listing-filter-options">{priceRanges.map(r=><Label className="listing-filter-choice" key={r.value}><RadioGroupItem value={r.value} className="catalog-radio"/>{t(r.label)}</Label>)}</RadioGroup></AccordionContent></AccordionItem>
            <AccordionItem value="materials" className="listing-filter-group"><AccordionTrigger className="listing-filter-trigger">{t("catalog.filters.materials")}</AccordionTrigger><AccordionContent className="listing-filter-content"><div className="listing-filter-options">{databaseMaterials.map(({ id: value, name: label })=><Label className="listing-filter-choice" key={value}><Checkbox checked={materials.includes(value)} onCheckedChange={checked=>setMaterials(previous=>checked ? (previous.includes(value) ? previous : [...previous,value]) : previous.filter(item=>item!==value))} className="catalog-checkbox"/>{label}</Label>)}{!loading && databaseMaterials.length === 0 && <p className="text-sm text-muted-foreground">Aucune matière disponible.</p>}</div></AccordionContent></AccordionItem>
          </Accordion>

        </aside>}
        <div className="listing-results" aria-label={t("catalog.resultsLabel")}>
          {loading ? <CatalogSkeleton listing /> : filtered.length ? <div className="listing-grid">{filtered.map(p=><ProductCard key={p.slug} product={p} listing/>)}</div> : <div className="empty-state"><h2>{t("catalog.empty.title")}</h2><p>{t("catalog.empty.description")}</p><Button className="pill dark" type="button" onClick={reset}>{t("catalog.filters.reset")}</Button></div>}
        </div>
      </div>
    </section>
  </div>;
}

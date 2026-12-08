"use client";
import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { products } from "./data";
import { furnitureCategories } from "./furniture-categories";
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
type Props = { initialQuery?: string; initialCategory?: string; initialAvailability?: string };
const priceRanges = [
  { value: "all", label: "Tous les prix", min: 0, max: Infinity },
  { value: "under-million", label: "Moins de 1 000 000 Ar", min: 0, max: 999999 },
  { value: "one-two", label: "1 000 000 à 2 000 000 Ar", min: 1000000, max: 2000000 },
  { value: "over-two", label: "Plus de 2 000 000 Ar", min: 2000001, max: Infinity },
];
const categoryNames: Record<string,string> = { Tous: "Tous les meubles", Salons: "Meubles de salon", Fauteuils: "Fauteuils", Tables: "Tables et salle à manger", Chambres: "Meubles de chambre" };
function categoryFilterValue(href: string) {
  return new URLSearchParams(href.split("?")[1]).get("categorie") ?? "Tous";
}
function categorySubmenuId(name: string) {
  return `listing-subcategories-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export function CatalogView({ initialQuery = "", initialCategory = "Tous", initialAvailability = "all" }: Props) {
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
    (category === "Tous" || p.category === category) &&
    normalized(p.name + " " + p.material).includes(normalized(query.trim())) &&
    (availability === "all" || p.madeToOrder === (availability === "order")) &&
    p.price >= range.min && p.price <= range.max &&
    (!materials.length || materials.some(material => material === "bois" ? normalized(p.material).includes("bois") : /textile|tissu/.test(normalized(p.material))))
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
    <div className="listing-promo"><span>Du mobilier en stock ou fabriqué sur commande.</span><Link href="/livraison-commandes">Découvrir les modalités</Link></div>
    <section className="listing-container" aria-label="Catalogue de meubles">
      <div className="listing-sticky"><div className="listing-toolbar"><h1>{categoryNames[category]} <span aria-live="polite">({filtered.length})</span></h1><div className="listing-controls">
        <Button variant="ghost" className="filter-toggle" type="button" aria-expanded={filtersVisible} aria-controls="catalog-filters" onClick={()=>setFiltersVisible(!filtersVisible)}>{filtersVisible ? "Masquer les filtres" : "Afficher les filtres"}<SlidersHorizontal size={20}/></Button>
        <div className="listing-sort"><span className="sr-only">Trier les meubles</span><Select value={sort} onValueChange={value=>setSort(value ?? "selection")}><SelectTrigger aria-label="Trier les meubles" className="catalog-select-trigger"><SelectValue/></SelectTrigger><SelectContent className="catalog-select-content"><SelectItem value="selection">Trier par : sélection</SelectItem><SelectItem value="asc">Prix croissant</SelectItem><SelectItem value="desc">Prix décroissant</SelectItem></SelectContent></Select></div>
      </div></div>
      <div className="listing-mobile-category-menu" onMouseLeave={()=>setActiveCategoryMenu(null)} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))setActiveCategoryMenu(null);}}>
        <div className="listing-mobile-categories" aria-label="Catégories mobiles">
          <Button variant="ghost" type="button" aria-pressed={selectedFurnitureCategory===null} onMouseEnter={()=>setActiveCategoryMenu(null)} onFocus={()=>setActiveCategoryMenu(null)} onClick={()=>selectFurnitureCategory(null)}>Tous les meubles</Button>
          {furnitureCategories.map(group=><Button variant="ghost" type="button" key={group.name} aria-pressed={selectedFurnitureCategory===group.name} aria-expanded={activeCategoryMenu===group.name} onMouseEnter={()=>setActiveCategoryMenu(group.name)} onFocus={()=>setActiveCategoryMenu(group.name)} onClick={()=>{setSelectedFurnitureCategory(group.name);setCategory(categoryFilterValue(group.href));setActiveCategoryMenu(activeCategoryMenu===group.name?null:group.name);}}>{group.name}</Button>)}
        </div>
        {activeCategoryGroups.length>0 && <nav className="listing-category-submenu" aria-label={`Sous-catégories ${activeCategoryMenu}`}>
          {activeCategoryGroups.map(group=><section key={group.name}>
            <h2>{group.name}</h2>
            <ul>{group.items.map(item=><li key={item}><Link href={group.href} onClick={()=>setActiveCategoryMenu(null)}>{item}</Link></li>)}</ul>
          </section>)}
        </nav>}
      </div>
      <div className="listing-mobile-filters" aria-label="Tri et filtres mobiles">
        <div className="mobile-filter-pill"><span className="sr-only">Trier sur mobile</span><Select value={sort} onValueChange={value=>setSort(value ?? "selection")}><SelectTrigger aria-label="Trier sur mobile" className="mobile-catalog-select"><SelectValue/></SelectTrigger><SelectContent className="catalog-select-content"><SelectItem value="selection">Trier par</SelectItem><SelectItem value="asc">Prix croissant</SelectItem><SelectItem value="desc">Prix décroissant</SelectItem></SelectContent></Select></div>
        <div className="mobile-filter-pill"><span className="sr-only">Disponibilité sur mobile</span><Select value={availability} onValueChange={value=>setAvailability(value ?? "all")}><SelectTrigger aria-label="Disponibilité sur mobile" className="mobile-catalog-select"><SelectValue/></SelectTrigger><SelectContent className="catalog-select-content"><SelectItem value="all">Disponibilité</SelectItem><SelectItem value="stock">En stock</SelectItem><SelectItem value="order">Sur commande</SelectItem></SelectContent></Select></div>
        <div className="mobile-filter-pill"><span className="sr-only">Budget sur mobile</span><Select value={price} onValueChange={value=>setPrice(value ?? "all")}><SelectTrigger aria-label="Budget sur mobile" className="mobile-catalog-select"><SelectValue/></SelectTrigger><SelectContent className="catalog-select-content">{priceRanges.map(r=><SelectItem key={r.value} value={r.value}>{r.value==="all"?"Prix":r.label}</SelectItem>)}</SelectContent></Select></div>
        <Button variant="outline" className="mobile-filter-pill" type="button" aria-expanded={filtersVisible} aria-controls="catalog-filters" onClick={()=>setFiltersVisible(!filtersVisible)}>Tous les filtres <SlidersHorizontal size={16}/></Button>
      </div>
      </div>
      {activeCount>0 && <div className="listing-active"><span>{activeCount} critère{activeCount>1?"s":""} actif{activeCount>1?"s":""}</span><Button variant="link" size="sm" type="button" onClick={reset}>Tout effacer <X size={15}/></Button>{query && <span>Recherche : « {query} »</span>}</div>}
      <div className={`listing-layout ${filtersVisible ? "" : "without-filters"}`}>
        {filtersVisible && <aside className="listing-sidebar" id="catalog-filters" aria-label="Filtres du catalogue">
          <Label className="listing-search"><Search size={18}/><Input aria-label="Rechercher dans le catalogue" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher un meuble" maxLength={100}/></Label>
          <nav className="listing-categories" aria-label="Catégories de meubles">
            <Button variant="ghost" type="button" aria-pressed={selectedFurnitureCategory===null} onClick={()=>selectFurnitureCategory(null)}>Tous les meubles</Button>
            {furnitureCategories.map(group=>{
              const expanded=activeCategoryMenu===group.name;
              const submenuId=categorySubmenuId(group.name);
              return <div className="listing-category-option" key={group.name}>
                <Button variant="ghost" type="button" aria-pressed={selectedFurnitureCategory===group.name} aria-expanded={expanded} aria-controls={submenuId} onClick={()=>{
                  selectFurnitureCategory(group.name);
                  setActiveCategoryMenu(expanded?null:group.name);
                }}>{group.name}</Button>
                {expanded && <div className="listing-sidebar-subcategories" id={submenuId}>
                  {group.items.map(item=><Link key={item} href={group.href} onClick={()=>setActiveCategoryMenu(null)}>{item}</Link>)}
                </div>}
              </div>;
            })}
          </nav>
          <Accordion multiple defaultValue={["availability","price"]} className="listing-filter-accordion">
            <AccordionItem value="availability" className="listing-filter-group"><AccordionTrigger className="listing-filter-trigger">Disponibilité</AccordionTrigger><AccordionContent className="listing-filter-content"><RadioGroup aria-label="Disponibilité" value={availability} onValueChange={value=>setAvailability(value ?? "all")} className="listing-filter-options">{[["all","Toutes"],["stock","En stock"],["order","Sur commande"]].map(([value,label])=><Label className="listing-filter-choice" key={value}><RadioGroupItem value={value} className="catalog-radio"/>{label}</Label>)}</RadioGroup></AccordionContent></AccordionItem>
            <AccordionItem value="price" className="listing-filter-group"><AccordionTrigger className="listing-filter-trigger">Prix</AccordionTrigger><AccordionContent className="listing-filter-content"><RadioGroup aria-label="Fourchette de prix" value={price} onValueChange={value=>setPrice(value ?? "all")} className="listing-filter-options">{priceRanges.map(r=><Label className="listing-filter-choice" key={r.value}><RadioGroupItem value={r.value} className="catalog-radio"/>{r.label}</Label>)}</RadioGroup></AccordionContent></AccordionItem>
            <AccordionItem value="materials" className="listing-filter-group"><AccordionTrigger className="listing-filter-trigger">Matières</AccordionTrigger><AccordionContent className="listing-filter-content"><div className="listing-filter-options">{[["bois","Bois"],["textile","Tissu et textile"]].map(([value,label])=><Label className="listing-filter-choice" key={value}><Checkbox checked={materials.includes(value)} onCheckedChange={checked=>setMaterials(previous=>checked ? (previous.includes(value) ? previous : [...previous,value]) : previous.filter(item=>item!==value))} className="catalog-checkbox"/>{label}</Label>)}</div></AccordionContent></AccordionItem>
          </Accordion>
          <p className="listing-disclaimer">Catalogue de démonstration.<br/>Photos, prix et disponibilités illustratifs.</p>
        </aside>}
        <div className="listing-results" aria-label="Résultats du catalogue">
          {filtered.length ? <div className="listing-grid">{filtered.map(p=><ProductCard key={p.slug} product={p} listing/>)}</div> : <div className="empty-state"><h2>Aucun meuble ne correspond.</h2><p>Modifiez vos critères pour explorer la collection.</p><Button className="pill dark" type="button" onClick={reset}>Réinitialiser les filtres</Button></div>}
        </div>
      </div>
    </section>
  </div>;
}

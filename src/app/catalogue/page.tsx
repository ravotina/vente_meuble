import { getTranslations } from "@/i18n/server";
import type { Metadata } from "next";
import "./catalogue.css";
import { CatalogView } from "@/features/catalog/catalog-view";
import { Suspense } from "react";
import { CatalogLoading } from "@/features/catalog/catalog-loading";
import { getCatalog } from "@/features/catalog/server";
export async function generateMetadata(): Promise<Metadata> { const t = await getTranslations(); return { title: t("navigation.catalog") }; }
type Search = Record<string, string | string[] | undefined>;
async function CatalogueContent({ searchParams }: { searchParams: Promise<Search> }) {
  const { categories: entries } = await getCatalog();
  const categories = entries.map(entry => entry.name);
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.slice(0,100) : "";
  const category = typeof params.categorie === "string" && categories.includes(params.categorie) ? params.categorie : "Tous";
  const availability = params.disponibilite === "stock" || params.disponibilite === "order" ? params.disponibilite : "all";
  return <CatalogView key={JSON.stringify([query,category,availability])} initialQuery={query} initialCategory={category} initialAvailability={availability}/>;
}

export default function Catalogue(props: { searchParams: Promise<Search> }) {
 return <Suspense fallback={<CatalogLoading />}><CatalogueContent {...props} /></Suspense>;
}

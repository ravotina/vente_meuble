import type { Metadata } from "next";
import "./catalogue.css";
import { CatalogView } from "@/features/catalog/catalog-view";
import { categories } from "@/features/catalog/data";
export const metadata: Metadata = { title: "Catalogue" };
type Search = Record<string, string | string[] | undefined>;
export default async function Catalogue({ searchParams }: { searchParams: Promise<Search> }) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.slice(0,100) : "";
  const category = typeof params.categorie === "string" && categories.includes(params.categorie) ? params.categorie : "Tous";
  const availability = params.disponibilite === "stock" || params.disponibilite === "order" ? params.disponibilite : "all";
  return <CatalogView key={JSON.stringify([query,category,availability])} initialQuery={query} initialCategory={category} initialAvailability={availability}/>;
}

import { getTranslations } from "@/i18n/server";
import type { Metadata } from "next";
import { FavoritesView } from "@/features/catalog/favorites-view";
export async function generateMetadata(): Promise<Metadata> { const t = await getTranslations(); return { title: t("navigation.favorites") }; }
export default async function FavoritesPage() {
  const t = await getTranslations();
 return <section className="section page-section"><div className="page-heading"><p className="eyebrow">{t("favoritesPage.eyebrow")}</p><h1>{t("favoritesPage.title")}</h1><p>{t("favoritesPage.description")}</p></div><FavoritesView/></section>; }

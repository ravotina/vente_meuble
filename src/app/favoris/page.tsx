import type { Metadata } from "next";
import { FavoritesView } from "@/features/catalog/favorites-view";
export const metadata: Metadata = { title: "Mes favoris" };
export default function FavoritesPage() { return <section className="section page-section"><div className="page-heading"><p className="eyebrow">Vos coups de cœur</p><h1>Mes favoris.</h1><p>Votre sélection est conservée dans ce navigateur, sans compte client.</p></div><FavoritesView/></section>; }

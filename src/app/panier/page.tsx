import type { Metadata } from "next";
import { CartView } from "@/features/cart/cart-view";
export const metadata: Metadata = { title: "Mon panier" };
export default function Panier() { return <section className="section page-section"><div className="page-heading"><p className="eyebrow">Vos envies prennent forme</p><h1>Mon panier.</h1></div><CartView/></section>; }

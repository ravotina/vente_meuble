import type { Metadata } from "next";
import { CheckoutForm } from "@/features/checkout/checkout-form";
export const metadata: Metadata = { title: "Préparer ma commande" };
export default function Commande() {return <section className="section page-section"><div className="page-heading"><p className="eyebrow">La prochaine étape</p><h1>Bientôt chez vous.</h1><p>Découvrez le parcours de commande en mode démonstration.</p></div><CheckoutForm/></section>;}

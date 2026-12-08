import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
export const metadata: Metadata = { title: "Mon compte" };
export default function AccountPage() { return <section className="section page-section"><div className="page-heading"><p className="eyebrow">Bienvenue chez Maison</p><h1>Votre espace,<br/><em>bientôt ici.</em></h1><p>La création de compte et la connexion ne sont pas encore disponibles dans cette démonstration.</p></div><div className="form-notice">Pour les futures commandes, un compte avec numéro de téléphone sera obligatoire. Aucun identifiant ni mot de passe n’est demandé pour le moment.</div><p style={{marginTop:32}}><Button nativeButton={false} render={<Link href="/catalogue"/>} className="pill dark">Continuer à découvrir les meubles</Button></p></section>; }

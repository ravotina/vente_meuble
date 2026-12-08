import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function NotFound(){return <section className="section empty-state"><p className="eyebrow">404</p><h1>Cette pièce reste à imaginer.</h1><p>La page ou le meuble recherché n’existe pas.</p><Button nativeButton={false} render={<Link href="/catalogue"/>} className="pill dark">Retour au catalogue</Button></section>;}

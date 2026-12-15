import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { Button } from "@/components/ui/button";
export default async function NotFound(){
  const t = await getTranslations();
return <section className="section empty-state"><p className="eyebrow">404</p><h1>{t("notFound.title")}</h1><p>{t("notFound.description")}</p><Button nativeButton={false} render={<Link href="/catalogue"/>} className="pill dark">{t("notFound.backToCatalog")}</Button></section>;}

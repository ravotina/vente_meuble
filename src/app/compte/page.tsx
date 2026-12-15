import { getTranslations } from "@/i18n/server";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
export async function generateMetadata(): Promise<Metadata> { const t = await getTranslations(); return { title: t("navigation.account") }; }
export default async function AccountPage() {
  const t = await getTranslations();
 return <section className="section page-section"><div className="page-heading"><p className="eyebrow">{t("accountPage.eyebrow")}</p><h1>{t("accountPage.title")}<br/><em>{t("accountPage.highlight")}</em></h1><p>{t("accountPage.description")}</p></div><div className="form-notice">{t("accountPage.notice")}</div><p style={{marginTop:32}}><Button nativeButton={false} render={<Link href="/catalogue"/>} className="pill dark">{t("common.actions.discoverCatalog")}</Button></p></section>; }

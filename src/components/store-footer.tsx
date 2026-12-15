import { getTranslations } from "@/i18n/server";
import Link from "next/link";
import { FooterSocialLinks, WhatsAppContact } from "@/components/social-links";
import { ArrowUpRight } from "lucide-react";
export async function StoreFooter() {
  const t = await getTranslations();

  return <footer className="store-footer">
    <div className="footer-top"><div><Link className="wordmark" href="/">{t("common.brand")}<span>.</span></Link><p>{t("footer.tagline")}<br />{t("footer.taglineHighlight")}</p><span className="eyebrow">{t("footer.location")}</span><FooterSocialLinks/></div>
      <div><h2>{t("footer.explore")}</h2><Link href="/catalogue">{t("catalog.allFurniture")}</Link><Link href="/selection">{t("navigation.selection")}</Link><Link href="/realisations">{t("navigation.projects")}</Link><Link href="/a-propos">{t("navigation.about")}</Link><Link href="/panier">{t("navigation.cart")}</Link></div>
      <div><h2>{t("footer.support")}</h2><Link href="/livraison-commandes">{t("footer.delivery")}</Link><Link href="/contact">{t("common.actions.contact")}</Link><Link href="/commande">{t("common.actions.prepareOrder")}</Link></div>
      <div className="footer-invite"><h2>{t("footer.ctaTitle")}</h2><Link href="/catalogue" className="text-link">{t("footer.cta")} <ArrowUpRight size={18} /></Link></div>
    </div><div className="footer-bottom"><span>© {new Date().getFullYear()} {t("footer.copyright")}</span><span>{t("footer.demoNote")}</span></div>
  <WhatsAppContact floating/></footer>;
}

"use client";
import { useTranslations } from "@/i18n/provider";

import { socialConfig, whatsappUrl } from "@/config/social";
import type { ReactNode } from "react";

function SocialIcon({ name }: { name: "facebook" | "linkedin" | "x" | "whatsapp" }) {
  const paths = {
    facebook: "M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.45h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z",
    linkedin: "M5.37 24H.4V7.98h4.97V24ZM2.88 5.8A2.9 2.9 0 1 1 2.9 0a2.9 2.9 0 0 1-.02 5.8ZM24 24h-4.96v-7.8c0-1.86-.04-4.25-2.59-4.25-2.59 0-2.99 2.02-2.99 4.12V24H8.5V7.98h4.76v2.19h.07c.66-1.26 2.28-2.59 4.7-2.59 5.03 0 5.97 3.31 5.97 7.61V24Z",
    x: "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.49l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41Z",
    whatsapp: "M20.52 3.48A11.9 11.9 0 0 0 12.04 0C5.43 0 .05 5.38.05 11.99c0 2.11.55 4.17 1.6 5.99L0 24l6.16-1.62a12 12 0 0 0 5.88 1.5h.01C18.65 23.88 24 18.5 24 11.9c0-3.2-1.24-6.2-3.48-8.42ZM12.04 21.86c-1.79 0-3.54-.48-5.07-1.39l-.36-.22-3.66.96.98-3.57-.24-.37a9.92 9.92 0 0 1-1.52-5.28c0-5.49 4.47-9.96 9.97-9.96a9.9 9.9 0 0 1 7.04 2.92 9.89 9.89 0 0 1 2.92 7.05c0 5.49-4.47 9.96-9.96 9.96Zm5.46-7.46c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z",
  };
  return <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true"><path d={paths[name]}/></svg>;
}
function SocialLink({ href, label, className, children }: { href: string; label: string; className: string; children: ReactNode }) {
  const t = useTranslations();

  return href ? <a href={href} className={className} aria-label={t(label)} target="_blank" rel="noopener noreferrer">{children}</a>
    : <button type="button" className={className} disabled title={t(label) + t("social.comingSoon")} aria-label={t(label) + t("social.comingSoon")}>{children}</button>;
}
export function FooterSocialLinks() {
  const t = useTranslations();

  return <div className="footer-socials" aria-label={t("social.label")}>{(["facebook","linkedin","x"] as const).map(name=><SocialLink key={name} href={socialConfig[name]} label={name==="facebook" ? t("social.facebook") : name==="linkedin" ? t("social.linkedin") : "X"} className="social-icon"><SocialIcon name={name}/></SocialLink>)}</div>;
}
export function WhatsAppContact({ floating = false, showNumber = false }: { floating?: boolean; showNumber?: boolean }) {
  const t = useTranslations();

  return <SocialLink href={whatsappUrl()} label={showNumber && socialConfig.whatsappNumber ? t("social.whatsappPrefix") + socialConfig.whatsappNumber : t("social.whatsappContact")} className={floating ? "whatsapp-floating" : showNumber ? "whatsapp-contact whatsapp-number" : "whatsapp-contact"}><SocialIcon name="whatsapp"/>{!floating && <span>{showNumber ? socialConfig.whatsappNumber || "+261 34 00 000 00" : t("social.whatsapp")}</span>}</SocialLink>;
}

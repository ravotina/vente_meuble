import { getCatalog } from "@/features/catalog/server";
import { CatalogProvider } from "@/features/catalog/provider";
import { Suspense } from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./store.css";
import "./header.css";
import "./company.css";
import { StoreHeader } from "@/components/store-header";
import { StoreFooter } from "@/components/store-footer";
import { getLocale, getMessages, getTranslations } from "@/i18n/server";
import { LocaleProvider } from "@/i18n/provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  return {
    title: { default: t(siteConfig.name), template: "%s | Maison" },
    description: t(siteConfig.description),
  };
}

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const catalog = getCatalog();
  const locale = await getLocale();
  const messages = getMessages(locale);
  const t = await getTranslations();
  return (
    <html lang={locale} className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <LocaleProvider locale={locale} messages={messages}>
          <CatalogProvider value={catalog}>
            <a className="skip-link" href="#main-content">{t("navigation.skip")}</a>
            <Suspense fallback={<CatalogProvider value={{ products: [], categories: [], materials: [] }}><StoreHeader loading /></CatalogProvider>}>
              <StoreHeader />
            </Suspense>
            <main id="main-content">{children}</main>
            <StoreFooter />
          </CatalogProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}

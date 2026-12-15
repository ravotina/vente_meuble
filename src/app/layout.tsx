import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./store.css";
import "./header.css";
import "./company.css";
import { CartProvider } from "@/features/cart/cart-provider";
import { StoreHeader } from "@/components/store-header";
import { StoreFooter } from "@/components/store-footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: siteConfig.name, template: "%s | Maison" },
  description: siteConfig.description,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body><CartProvider><a className="skip-link" href="#main-content">Aller au contenu</a><StoreHeader /><main id="main-content">{children}</main><StoreFooter /></CartProvider></body>
    </html>
  );
}

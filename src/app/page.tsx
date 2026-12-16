import { Suspense } from "react";
import { CatalogSkeleton } from "@/features/catalog/catalog-skeleton";
import { getTranslations } from "@/i18n/server";
import Image from "next/image";
import { HeroCarousel } from "@/components/hero-carousel";
import Link from "next/link";
import { ArrowUpRight, Truck, Armchair, Wallet } from "lucide-react";
import { getCatalog } from "@/features/catalog/server";
import { ProductCard } from "@/features/catalog/product-card";
import { Button } from "@/components/ui/button";
export default async function Home() {
  const t = await getTranslations();

  return <>
    <HeroCarousel><div className="hero-content"><p className="eyebrow">{t("home.hero.eyebrow")}</p><h1>{t("home.hero.title")}<br /><em>{t("home.hero.highlight")}</em></h1><p>{t("home.hero.description")}<br />{t("home.hero.invitation")}</p><Button nativeButton={false} render={<Link href="/catalogue"/>} className="pill light">{t("common.actions.discoverCatalog")} <ArrowUpRight size={18} /></Button></div><div className="hero-bottom"><span>{t("home.hero.signature")}</span></div></HeroCarousel>
    <div className="benefits"><div><Truck /><span>{t("home.benefits.delivery.title")}<small>{t("home.benefits.delivery.description")}</small></span></div><div><Armchair /><span>{t("home.benefits.availability.title")}<small>{t("home.benefits.availability.description")}</small></span></div><div><Wallet /><span>{t("home.benefits.payment.title")}<small>{t("home.benefits.payment.description")}</small></span></div></div>
    <section className="section"><div className="section-heading"><div><p className="eyebrow">{t("home.rooms.eyebrow")}</p><h2>{t("home.rooms.title")}</h2></div><Link href="/catalogue" className="text-link">{t("common.actions.exploreCatalog")} <ArrowUpRight size={18} /></Link></div><div className="room-grid">{[{name:"home.rooms.livingRoom.title",image:"/images/sofa.jpg",caption:"home.rooms.livingRoom.description"},{name:"home.rooms.diningRoom.title",image:"/images/dining.jpg",caption:"home.rooms.diningRoom.description"},{name:"home.rooms.bedroom.title",image:"/images/bedroom.jpg",caption:"home.rooms.bedroom.description"}].map((room,i)=><Link href="/catalogue" key={room.name} className="room-card"><Image src={room.image} alt={t(room.name)} fill sizes="(max-width: 650px) 100vw, 33vw" /><div><span className="eyebrow">0{i+1} {t("home.rooms.label")}</span><h3>{t(room.name)}</h3><p>{t(room.caption)}</p></div><ArrowUpRight className="room-arrow" /></Link>)}</div></section>
    <section className="section featured"><div className="section-heading"><div><p className="eyebrow">{t("home.featured.eyebrow")}</p><h2>{t("home.featured.title")}</h2></div><Link href="/selection" className="text-link">{t("common.actions.viewSelection")} <ArrowUpRight size={18}/></Link></div><Suspense fallback={<CatalogSkeleton count={1} />}><CatalogCards /></Suspense></section>
    <section className="story"><div className="story-photo"><Image src="/images/chair.jpg" alt={t("common.images.armchair")} fill sizes="(max-width: 760px) 100vw, 50vw" /></div><div className="story-copy"><p className="eyebrow">{t("home.story.eyebrow")}</p><h2>{t("home.story.title")}<br />{t("home.story.highlight")}</h2><p>{t("home.story.description")}</p><Button nativeButton={false} render={<Link href="/contact"/>} className="pill dark">{t("common.actions.discussInterior")} <ArrowUpRight size={18}/></Button><p className="fineprint">{t("home.story.paymentNote")} <Link href="/livraison-commandes">{t("home.story.terms")}</Link></p></div></section>
  </>;
}

async function CatalogCards() {
 const { products } = await getCatalog();
 return <div className="product-grid">{products.slice(0,3).map(product=><ProductCard key={product.slug} product={product}/>)}</div>;
}

"use client";
import { useTranslations } from "@/i18n/provider";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import { ArrowUpRight } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, type CarouselApi } from "@/components/ui/carousel";
import type { Product } from "./data";

export function ProductGallery({ product }: { product: Product }) {
  const t = useTranslations();
  const photos = Array.from(new Map([{ src: product.image, alt: t("carousel.modelAlt", { name: product.name }) }, ...(product.images ?? [])].map(photo => [photo.src, photo])).values());
  return photos.length > 1 ? <MultiplePhotos product={product} photos={photos}/> : <ProductPhoto product={product} photo={photos[0]}/>;
}
function ProductPhoto({ product, photo }: { product: Product; photo: { src: string; alt: string } }) {
  const t = useTranslations();

  return <Link href={"/catalogue/" + encodeURIComponent(product.slug)} className="product-photo"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 480px) 100vw, (max-width: 1000px) 50vw, 33vw" draggable={false}/><span className="product-tag">{product.madeToOrder ? t("navigation.customOrder") : t("common.availability.inStock")}</span><span className="product-arrow"><ArrowUpRight size={20}/></span></Link>;
}
function MultiplePhotos({ product, photos }: { product: Product; photos: { src: string; alt: string }[] }) {
  const t = useTranslations();
  const [api,setApi] = useState<CarouselApi>();
  const root = useRef<HTMLDivElement>(null);
  const autoplay = useMemo(() => Autoplay({delay:6000,stopOnInteraction:true,playOnInit:false,stopOnFocusIn:false}),[]);
  const fade = useMemo(() => Fade(),[]);
  useEffect(() => {
    if (!api) return;
    const card = root.current?.closest(".product-card");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let hovered = false;
    const update = () => {
      if (hovered || document.hidden || motion.matches || card?.contains(document.activeElement) || api.scrollSnapList().length < 2) autoplay.stop();
      else autoplay.play();
    };
    const enter = () => { hovered=true; update(); };
    const leave = () => { hovered=false; update(); };
    const blur = () => queueMicrotask(update);
    card?.addEventListener("mouseenter",enter); card?.addEventListener("mouseleave",leave);
    card?.addEventListener("focusin",update); card?.addEventListener("focusout",blur);
    motion.addEventListener("change",update); document.addEventListener("visibilitychange",update); api.on("reInit",update); update();
    return () => {
      autoplay.stop(); api.off("reInit",update);
      card?.removeEventListener("mouseenter",enter); card?.removeEventListener("mouseleave",leave);
      card?.removeEventListener("focusin",update); card?.removeEventListener("focusout",blur);
      motion.removeEventListener("change",update); document.removeEventListener("visibilitychange",update);
    };
  },[api,autoplay]);
  return <Carousel ref={root} setApi={setApi} plugins={[autoplay,fade]} opts={{loop:true,duration:35}} className="product-gallery" aria-label={t("carousel.photosLabel", { name: product.name })}>
    <CarouselContent className="product-gallery-track">{photos.map((photo,index)=><CarouselItem key={photo.src} className="product-gallery-slide" aria-label={t("carousel.photoPosition", { index: index + 1, count: photos.length })}><ProductPhoto product={product} photo={photo}/></CarouselItem>)}</CarouselContent>
    <div className="product-gallery-controls"><CarouselPrevious aria-label={t("carousel.previousPhotoLabel", { name: product.name })}/><CarouselNext aria-label={t("carousel.nextPhotoLabel", { name: product.name })}/></div>
  </Carousel>;
}

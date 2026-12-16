"use client";
import { useTranslations } from "@/i18n/provider";


import Image from "next/image";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import type { Product } from "./data";

export function ProductDetailGallery({ product }: { product: Product }) {
  const t = useTranslations();

  const photos = Array.from(new Map([
    { src: product.image, alt: t("carousel.illustrationAlt", { name: product.name }) },
    ...(product.images ?? []),
  ].map(photo => [photo.src, photo])).values());

  const photoView = (photo: typeof photos[number], index: number) => (
    <div className="detail-photo">
      <Image src={photo.src} alt={photo.alt} fill preload={index === 0} sizes="(max-width: 850px) 88vw, 50vw" />
    </div>
  );

  if (photos.length === 1) return <div className="detail-gallery">{photoView(photos[0], 0)}</div>;

  return <Carousel opts={{ loop: true }} className="detail-gallery" aria-label={t("carousel.photosLabel", { name: product.name })}>
    <CarouselContent className="product-gallery-track">
      {photos.map((photo, index) => <CarouselItem key={photo.src} className="product-gallery-slide" aria-label={t("carousel.photoPosition", { index: index + 1, count: photos.length })}>
        {photoView(photo, index)}
      </CarouselItem>)}
    </CarouselContent>
    <div className="product-gallery-controls">
      <CarouselPrevious aria-label={t("carousel.previousPhoto")} />
      <CarouselNext aria-label={t("carousel.nextPhoto")} />
    </div>
  </Carousel>;
}

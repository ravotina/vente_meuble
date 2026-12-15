"use client";

import Image from "next/image";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import type { Product } from "./data";

export function ProductDetailGallery({ product }: { product: Product }) {
  const photos = Array.from(new Map([
    { src: product.image, alt: `${product.name} — photo d’illustration` },
    ...(product.images ?? []),
  ].map(photo => [photo.src, photo])).values());

  const photoView = (photo: typeof photos[number], index: number) => (
    <div className="detail-photo">
      <Image src={photo.src} alt={photo.alt} fill preload={index === 0} sizes="(max-width: 850px) 88vw, 50vw" />
    </div>
  );

  if (photos.length === 1) return photoView(photos[0], 0);

  return <Carousel opts={{ loop: true }} className="detail-gallery" aria-label={`Photos de ${product.name}`}>
    <CarouselContent className="product-gallery-track">
      {photos.map((photo, index) => <CarouselItem key={photo.src} className="product-gallery-slide" aria-label={`Photo ${index + 1} sur ${photos.length}`}>
        {photoView(photo, index)}
      </CarouselItem>)}
    </CarouselContent>
    <div className="product-gallery-controls">
      <CarouselPrevious aria-label="Photo précédente" />
      <CarouselNext aria-label="Photo suivante" />
    </div>
  </Carousel>;
}

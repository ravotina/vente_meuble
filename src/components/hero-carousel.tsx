"use client";
import { useTranslations } from "@/i18n/provider";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";

const slides = [
  { src: "/images/maison-hero.jpg", alt: "common.images.livingRoom" },
  { src: "/images/dining.jpg", alt: "common.images.diningRoom" },
  { src: "/images/bedroom.jpg", alt: "common.images.bedroom" },
];
function subscribeMotion(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
export function HeroCarousel({ children }: { children: ReactNode }) {
  const t = useTranslations();

  const reducedMotion = useSyncExternalStore(subscribeMotion, () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, () => true);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const running = !reducedMotion && visible;
  useEffect(() => {
    const update = () => setVisible(!document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setIndex(current => (current + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, [running]);

  return <section className="hero hero-carousel" aria-label={t("home.hero.carouselLabel")} aria-roledescription="carrousel">
    <div className="hero-images">{slides.map((slide, position) => <div key={slide.src} className={position === index ? "hero-slide is-visible" : "hero-slide"} role="group" aria-roledescription="diapositive" aria-label={t(slide.alt)} aria-hidden={position !== index}>
      <Image src={slide.src} alt={t(slide.alt)} fill preload={position === 0} loading={position === 0 ? undefined : "eager"} sizes="100vw"/>
    </div>)}</div>
    <div className="hero-shade"/>
    {children}
  </section>;
}

"use client";
import Image from "next/image";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";

const slides = [
  { src: "/images/hero.jpg", alt: "Salon lumineux aux matières naturelles" },
  { src: "/images/dining.jpg", alt: "Table et chaises dans une salle à manger" },
  { src: "/images/bedroom.jpg", alt: "Chambre aux tons doux et chaleureux" },
];
function subscribeMotion(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
export function HeroCarousel({ children }: { children: ReactNode }) {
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

  return <section className="hero hero-carousel" aria-label="Inspirations pour votre intérieur" aria-roledescription="carrousel">
    <div className="hero-images">{slides.map((slide, position) => <div key={slide.src} className={position === index ? "hero-slide is-visible" : "hero-slide"} role="group" aria-roledescription="diapositive" aria-label={slide.alt} aria-hidden={position !== index}>
      <Image src={slide.src} alt={slide.alt} fill preload={position === 0} loading={position === 0 ? undefined : "eager"} sizes="100vw"/>
    </div>)}</div>
    <div className="hero-shade"/>
    {children}
  </section>;
}

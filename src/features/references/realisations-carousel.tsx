"use client";
import { useTranslations } from "@/i18n/provider";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, type CarouselApi } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import type { Realisation } from "./data";
function useAutoCarousel(paused = false, delay = 6000) {
  const [api, setApi] = useState<CarouselApi>();
  const plugin = useMemo(() => Autoplay({ delay, stopOnInteraction: true, stopOnMouseEnter: false, stopOnFocusIn: false, playOnInit: false }), [delay]);
  useEffect(() => {
    if (!api) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { if (paused || document.hidden || motion.matches || api.scrollSnapList().length < 2) plugin.stop(); else plugin.play(); };
    update();
    api.on("reInit", update);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => { api.off("reInit", update); plugin.stop(); motion.removeEventListener("change", update); document.removeEventListener("visibilitychange", update); };
  }, [api, plugin, paused]);
  return { api, setApi, plugins: [plugin] };
}
function ProjectPhotos({ project, preview, examples, paused }: { project: Realisation; preview: boolean; examples: Realisation[]; paused: boolean }) {
  const t = useTranslations();

  const { setApi, plugins } = useAutoCarousel(paused, 3000);
  const fade = useMemo(() => Fade(), []);
  const photos = project.images?.length ? project.images : preview
    ? [project, ...examples.filter(item => item.image !== project.image)].map(item => ({ src: item.image, alt: item.imageAlt }))
    : [{ src: project.image, alt: project.imageAlt }];
  return <Carousel setApi={setApi} plugins={[...plugins, fade]} opts={{ loop: true, watchFocus: false, duration: 35 }} className="reference-photo-carousel" aria-label={t("carousel.photosLabel", { name: t(project.title) })} tabIndex={0}>
    <CarouselContent className="reference-photo-track">{photos.map((photo,index)=><CarouselItem className="reference-photo-slide" key={photo.src + index} aria-label={t("carousel.photoPosition", { index: index + 1, count: photos.length })}><div className="reference-image"><Image src={photo.src} alt={t(photo.alt)} fill sizes="(max-width: 1023px) 45vw, 30vw" draggable={false}/></div></CarouselItem>)}</CarouselContent>
    {photos.length > 1 && <div className="photo-navigation"><CarouselPrevious aria-label={t("carousel.previousPhoto")}/><CarouselNext aria-label={t("carousel.nextPhoto")}/></div>}
  </Carousel>;
}
export function RealisationsCarousel({ projects, preview }: { projects: Realisation[]; preview: boolean }) {
  const t = useTranslations();

  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = hovered || focused;
  const { api, setApi, plugins } = useAutoCarousel(paused);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    const photo = element?.querySelector<HTMLElement>(".reference-image");
    if (!element || !photo) return;
    const align = () => element.style.setProperty("--photo-center", (photo.getBoundingClientRect().top - element.getBoundingClientRect().top + photo.getBoundingClientRect().height / 2) + "px");
    const observer = new ResizeObserver(align);
    observer.observe(photo);
    align();
    return () => observer.disconnect();
  }, []);
  return <Carousel onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }} ref={root} setApi={setApi} plugins={plugins} opts={{ loop: true, align: "start", watchDrag: (_api,event) => !(event.target instanceof Element && event.target.closest(".reference-photo-carousel")) }} className="realisations-carousel" aria-label={t("navigation.projects")} tabIndex={0}
    onKeyDownCapture={event => {
      if (event.target instanceof Element && event.target.closest(".reference-photo-carousel")) return;
      if (event.key === "ArrowLeft") { event.preventDefault(); api?.scrollPrev(); }
      if (event.key === "ArrowRight") { event.preventDefault(); api?.scrollNext(); }
    }}>
    <CarouselContent className="realisations-track">{projects.map((project,index)=><CarouselItem className="realisation-slide basis-1/2 lg:basis-1/3" key={project.title} aria-label={t("carousel.projectPosition", { index: index + 1, count: projects.length, name: t(project.title) })}>
      <Card className="reference-card"><CardContent className="reference-card-content"><article><ProjectPhotos project={project} preview={preview} examples={projects} paused={paused}/><div className="reference-copy"><p className="eyebrow">{t(project.category)}</p><h3>{t(project.title)}</h3><p>{t(project.description)}</p></div></article></CardContent></Card>
    </CarouselItem>)}</CarouselContent>
    <div className="reference-navigation"><CarouselPrevious aria-label={t("carousel.previousProjects")}/><CarouselNext aria-label={t("carousel.nextProjects")}/></div>
  </Carousel>;
}

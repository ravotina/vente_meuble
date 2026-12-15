"use client";
import { useTranslations } from "@/i18n/provider";

import { useState } from "react";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFavorites } from "./use-favorites";
export function FavoriteButton({ slug, name }: { slug: string; name: string }) {
  const t = useTranslations();

  const { favorites, toggle } = useFavorites();
  const [error, setError] = useState(false);
  const selected = favorites.includes(slug);
  return <><Button type="button" variant="ghost" size="icon" className="favorite-button" aria-label={t(selected ? "favorites.removeLabel" : "favorites.addLabel", { name: t(name) })} aria-pressed={selected} onClick={() => setError(!toggle(slug))}><Heart size={21} fill={selected ? "currentColor" : "none"}/></Button>{error && <span className="favorite-error" role="status">{t("favorites.storageError")}</span>}</>;
}

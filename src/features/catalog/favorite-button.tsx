"use client";
import { useState } from "react";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFavorites } from "./use-favorites";
export function FavoriteButton({ slug, name }: { slug: string; name: string }) {
  const { favorites, toggle } = useFavorites();
  const [error, setError] = useState(false);
  const selected = favorites.includes(slug);
  return <><Button type="button" variant="ghost" size="icon" className="favorite-button" aria-label={`${selected ? "Retirer" : "Ajouter"} ${name} ${selected ? "des" : "aux"} favoris`} aria-pressed={selected} onClick={() => setError(!toggle(slug))}><Heart size={21} fill={selected ? "currentColor" : "none"}/></Button>{error && <span className="favorite-error" role="status">Le stockage des favoris est bloqué dans ce navigateur.</span>}</>;
}

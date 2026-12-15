export type Realisation = {
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  images?: { src: string; alt: string }[];
};
export type ClientReference = { name: string; logo?: string };
// Ajouter ici uniquement les projets réalisés et les sociétés clientes confirmées.
export const realisations: Realisation[] = [];
export const clientReferences: ClientReference[] = [];

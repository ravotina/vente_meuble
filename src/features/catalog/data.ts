export type Product = {
  // Display text uses translation keys; filters and search aliases stay independent of the locale.
  slug: string; name: string; category: string; price: number;
  searchText: string; materialTags: string[];
  images?: { src: string; alt: string }[];
  image: string; material: string; dimensions: string; madeToOrder: boolean; description: string;
};
export const products: Product[] = [
  {"slug":"salon-inspiration-exemple","name":"products.inspiration.name","category":"Salons","price":1850000,"image":"/images/hero.jpg","images":[{"src":"/images/sofa.jpg","alt":"products.inspiration.images.sofa"},{"src":"/images/chair.jpg","alt":"products.inspiration.images.armchair"}],"material":"products.inspiration.material","dimensions":"products.inspiration.dimensions","madeToOrder":true,"description":"products.inspiration.description", searchText: "Salon Inspiration — exemple Exemples de bois et de textile", materialTags: ["bois","textile"] },
  { slug: "canape-ravina", name: "products.ravina.name", category: "Salons", price: 1850000, image: "/images/sofa.jpg", material: "products.ravina.material", dimensions: "210 × 90 × 80 cm", madeToOrder: true, description: "products.ravina.description" , searchText: "Canapé Ravina Tissu et structure bois", materialTags: ["bois","textile"] },
  { slug: "fauteuil-soa", name: "products.soa.name", category: "Fauteuils", price: 650000, image: "/images/chair.jpg", material: "products.soa.material", dimensions: "75 × 78 × 85 cm", madeToOrder: false, description: "products.soa.description" , searchText: "Fauteuil Soa Revêtement textile", materialTags: ["textile"] },
  { slug: "ensemble-tana", name: "products.tana.name", category: "Tables", price: 2400000, image: "/images/dining.jpg", material: "products.materials.woodTextile", dimensions: "products.tana.dimensions", madeToOrder: true, description: "products.tana.description" , searchText: "Ensemble Tana Bois et textile", materialTags: ["bois","textile"] },
  { slug: "chambre-aina", name: "products.aina.name", category: "Chambres", price: 2900000, image: "/images/bedroom.jpg", material: "products.materials.woodTextile", dimensions: "products.aina.dimensions", madeToOrder: true, description: "products.aina.description" , searchText: "Chambre Aina Bois et textile", materialTags: ["bois","textile"] },
];
export const categories = ["Tous", "Salons", "Fauteuils", "Tables", "Chambres"];
export const categoryLabels: Record<string, string> = {
  Tous: "common.all",
  Salons: "furniture.categories.livingRoom",
  Fauteuils: "furniture.categories.armchairs",
  Tables: "furniture.categories.tables",
  Chambres: "furniture.categories.bedrooms",
};
export function formatPrice(value: number) {
  return new Intl.NumberFormat("fr-MG", { maximumFractionDigits: 0 }).format(value) + " Ar";
}

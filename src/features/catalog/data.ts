export type Product = {
  slug: string; name: string; category: string; price: number;
  image: string; material: string; dimensions: string; madeToOrder: boolean; description: string;
};
export const products: Product[] = [
  { slug: "canape-ravina", name: "Canapé Ravina", category: "Salons", price: 1850000, image: "/images/sofa.jpg", material: "Tissu et structure bois", dimensions: "210 × 90 × 80 cm", madeToOrder: true, description: "Des lignes accueillantes et une assise généreuse pour faire du salon le cœur de votre intérieur." },
  { slug: "fauteuil-soa", name: "Fauteuil Soa", category: "Fauteuils", price: 650000, image: "/images/chair.jpg", material: "Revêtement textile", dimensions: "75 × 78 × 85 cm", madeToOrder: false, description: "Une silhouette douce pour aménager un coin lecture ou compléter votre salon." },
  { slug: "ensemble-tana", name: "Ensemble Tana", category: "Tables", price: 2400000, image: "/images/dining.jpg", material: "Bois et textile", dimensions: "Table : 180 × 90 × 75 cm", madeToOrder: true, description: "Un espace pour se retrouver, partager un repas et prolonger les conversations." },
  { slug: "chambre-aina", name: "Chambre Aina", category: "Chambres", price: 2900000, image: "/images/bedroom.jpg", material: "Bois et textile", dimensions: "Couchage : 160 × 200 cm", madeToOrder: true, description: "Des matières chaleureuses et des couleurs apaisantes pour une chambre qui invite au repos." },
];
export const categories = ["Tous", "Salons", "Fauteuils", "Tables", "Chambres"];
export function formatPrice(value: number) {
  return new Intl.NumberFormat("fr-MG", { maximumFractionDigits: 0 }).format(value) + " Ar";
}

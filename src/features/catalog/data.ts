export type Product = {
  // Public catalog data loaded from PostgreSQL; content stays as entered by the administrator.
  categories: string[]; slug: string; name: string; category: string; price: number;
  searchText: string; materialTags: string[];
  images?: { src: string; alt: string }[];
  image: string; material: string; dimensions: string; madeToOrder: boolean; description: string;
};
export function formatPrice(value: number) {
  return new Intl.NumberFormat("fr-MG", { maximumFractionDigits: 0 }).format(value) + " Ar";
}

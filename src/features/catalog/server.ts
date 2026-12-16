import "server-only";
import { cache } from "react";
import { getDb } from "@/lib/db";
import type { Product } from "./data";

export const getCatalog = cache(async () => {
  const db = getDb();
  const [rows, categories, links, materials, materialLinks] = await Promise.all([
    db`select slug, name, id, price, description, dimensions, "madeToOrder", "imageUrl", images from products order by "updatedAt" desc`,
    db<{ id: string; name: string }[]>`select id, name from categories order by name`,
    db<{ productId: string; name: string }[]>`select pc."productId", c.name from product_categories pc join categories c on c.id = pc."categoryId" order by c.name`,
    db<{ id: string; name: string }[]>`select id, name from materials order by name`,
    db<{ productId: string; materialId: string; name: string }[]>`select pm."productId", m.id as "materialId", m.name from product_materials pm join materials m on m.id = pm."materialId" order by m.name`,
  ]);
  const products: Product[] = rows.map(row => {
    const names = links.filter(link => link.productId === row.id).map(link => link.name);
    const selectedMaterials = materialLinks.filter(link => link.productId === row.id);
    const material = selectedMaterials.map(link => link.name).join(", ");
    return {
      slug: row.slug, name: row.name, category: names.join(", "), categories: names,
      price: row.price, description: row.description, material,
      dimensions: row.dimensions, madeToOrder: row.madeToOrder, image: row.imageUrl,
      images: (row.images as { url: string }[]).map(image => ({ src: image.url, alt: row.name })),
      searchText: [row.name, row.description, material, ...names].join(" "),
      materialTags: selectedMaterials.map(link => link.materialId),
    };
  });
  return { products, materials: materials.map(material => ({ id: material.id, name: material.name })), categories: categories.map(category => ({ id: category.id, name: category.name })) };
});

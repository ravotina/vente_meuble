export function catalogGroups(categories: { id: string; name: string }[]) {
  return categories.map(category => ({ name: category.name, href: '/catalogue?categorie=' + encodeURIComponent(category.name), items: [category.name] }));
}

import { CatalogProvider } from "./provider";
import { CatalogView } from "./catalog-view";

export function CatalogLoading() {
  return <CatalogProvider value={{ products: [], categories: [], materials: [] }}><CatalogView loading /></CatalogProvider>;
}

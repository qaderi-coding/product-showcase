import productsData from "@/data/products.json";
import type { Product } from "./types";

export const products: Product[] = productsData as unknown as Product[];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  currency: string;
  inStock: boolean;
  stockCount: number;
  shortDescription: string;
  introduction: string;
  images: string[];
  specSheetImage: string | null;
  videoSrc: string | null;
  specifications: Record<string, string>;
  tags: string[];
}

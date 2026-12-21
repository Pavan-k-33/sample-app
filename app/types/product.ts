export type Category = 'men' | 'women' | 'kids' | 'ftw' | 'accessories';

export interface ProductColor {
  id: string;
  name: string;
  hex: string;
  image: string;
}

export interface ProductSummary {
  id: string;
  title: string;
  price: number;
  currency: string;
  category: Category;
  thumbnail: string;
}

export interface Product extends ProductSummary {
  sizes: string[];
  colors: ProductColor[];
  description: string;
  highlights: string[];
  relatedProductIds: string[];
}

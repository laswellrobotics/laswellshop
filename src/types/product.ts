export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  rating: number;
  stock: number;
  images: string[];
  shortSpecs: string[];
  specs: Record<string, string>;
  description: string;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Filters {
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  search?: string;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

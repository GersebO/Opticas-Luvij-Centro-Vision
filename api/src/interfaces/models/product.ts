// Refleja exactamente el jsonb de app.product_build (migrations/003_catalog.sql)
export interface ProductImage {
  id: string;
  url: string;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  currency: string;
  tag: string | null;
  description: string;
  features: string[];
  images: ProductImage[];
  isActive: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date | null;
}

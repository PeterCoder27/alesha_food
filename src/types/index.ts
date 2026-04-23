// ─────────────────────────────────────────────
// DOMAIN TYPES — Alesha Food
// ─────────────────────────────────────────────

export type ProductCategory = 'comidas' | 'guarniciones' | 'bebidas';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  description?: string;
  tag?: string;
  image?: string; // URL imagen del producto (placeholder si no existe)
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CustomerInfo {
  firstName: string;
  lastName: string;
}

export interface Order {
  customer: CustomerInfo;
  items: CartItem[];
  total: number;
  timestamp: string;
}

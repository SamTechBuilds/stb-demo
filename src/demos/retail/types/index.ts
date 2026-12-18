export interface RsProduct {
  id: string;
  slug: string;
  name: string;
  category: string;
  brand: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  colors: string[];
  sizes: string[];
  specifications: Record<string, string>;
  status: 'in-stock' | 'low-stock' | 'sold-out';
  featured: boolean;
  isNew: boolean;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
}

export type OrderStatus = 'placed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface RsOrder {
  id: string;
  orderNumber: string;
  customerEmail: string;
  customerName: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
}

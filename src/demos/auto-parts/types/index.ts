export interface Product {
  id: string;
  name: string;
  slug: string;
  partNumber: string;
  brand: string;
  category: string;
  subcategory: string;
  description: string;
  price: number;
  mrp: number;
  stock: number;
  images: string[];
  compatibility: string[];
  specifications: Record<string, string>;
  featured: boolean;
  bestSeller: boolean;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  createdAt: string;
}

export type OrderStatus = 'placed' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  items: Array<{ productId: string; name: string; price: number; quantity: number; image?: string }>;
  subtotal: number;
  shipping: number;
  tax?: number;
  total: number;
  status: OrderStatus;
  shippingAddress: string;
  paymentMethod: string;
  createdAt: string;
  timeline: Array<{ status: OrderStatus; timestamp: string; note: string }>;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  productCount: number;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  productCount: number;
}

export type SortOption = 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc' | 'newest';

export type EnquiryStatus = 'new' | 'in-progress' | 'resolved';

export interface Enquiry {
  id: string;
  reference: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

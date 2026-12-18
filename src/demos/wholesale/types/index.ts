export interface WsProduct {
  id: string;
  sku: string;
  name: string;
  category: string;
  brand: string;
  description: string;
  unitPrice: number;
  unit: string;
  moq: number; // minimum order quantity
  stock: number;
  leadTime: string;
  images: string[];
  specifications: Record<string, string>;
  tierPricing: { minQty: number; price: number }[];
  status: 'in-stock' | 'low-stock' | 'backorder';
}

export interface BulkOrderItem {
  productId: string;
  sku: string;
  name: string;
  unitPrice: number;
  quantity: number;
}

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface BulkOrder {
  id: string;
  orderNumber: string;
  accountId: string;
  companyName: string;
  items: BulkOrderItem[];
  subtotal: number;
  status: OrderStatus;
  poNumber: string;
  createdAt: string;
  updatedAt: string;
}

export type EnquiryStatus = 'new' | 'in-progress' | 'resolved';

export interface BulkEnquiry {
  id: string;
  reference: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  productName: string;
  quantity: number;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface Account {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  accountTier: 'standard' | 'preferred' | 'enterprise';
  creditLimit: number;
  city: string;
  createdAt: string;
}

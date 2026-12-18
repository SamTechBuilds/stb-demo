export interface Restaurant {
  id: string;
  slug: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  minOrder: number;
  image: string;
  featured: boolean;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  veg: boolean;
  spicy: boolean;
}

export interface CartItem {
  menuItemId: string;
  restaurantId: string;
  name: string;
  price: number;
  quantity: number;
}

export type OrderStatus = 'placed' | 'preparing' | 'out-for-delivery' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  reference: string;
  restaurantId: string;
  restaurantName: string;
  items: CartItem[];
  total: number;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  address: string;
  status: OrderStatus;
  createdAt: string;
}

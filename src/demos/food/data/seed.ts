import type { Order } from '@/demos/food/types';

const now = Date.now();
const days = (n: number) => new Date(now - n * 86400000).toISOString();

export const SEED_ORDERS: Order[] = [
  {
    id: 'ord-1', reference: 'FO-A1B2C3', restaurantId: 'r-01', restaurantName: 'Spice Route Kitchen',
    items: [
      { menuItemId: 'mi-01', restaurantId: 'r-01', name: 'Butter Chicken', price: 320, quantity: 1 },
      { menuItemId: 'mi-03', restaurantId: 'r-01', name: 'Garlic Naan', price: 60, quantity: 2 },
    ],
    total: 440, customerName: 'Monica Hale (Demo Customer)', customerPhone: '555-0101', customerEmail: 'monica.hale@example.com', address: '12 Birchwood Lane', status: 'delivered', createdAt: days(2),
  },
  {
    id: 'ord-2', reference: 'FO-D4E5F6', restaurantId: 'r-04', restaurantName: 'The Burger Yard',
    items: [{ menuItemId: 'mi-11', restaurantId: 'r-04', name: 'Classic Cheeseburger', price: 220, quantity: 2 }],
    total: 440, customerName: 'Tom Alvarez (Demo Customer)', customerPhone: '555-0102', customerEmail: 'tom.alvarez@example.com', address: '48 Market Street', status: 'out-for-delivery', createdAt: days(0),
  },
];

import type { Order } from '../types';

function daysAgo(d: number): string {
  return new Date(Date.now() - d * 86400000).toISOString();
}

export const SEED_ORDERS: Order[] = [
  {
    id: 'ORD-1001', customerId: 'cust-001', customerName: 'Rahul Sharma', customerEmail: 'rahul.sharma@demo.store',
    items: [
      { productId: 'p-005', name: 'Front Disc Brake Pad Set', price: 850, quantity: 2, image: '' },
      { productId: 'p-017', name: 'Premium Air Filter Element', price: 380, quantity: 1, image: '' },
    ],
    subtotal: 2080, shipping: 99, tax: 374, total: 2553,
    status: 'delivered',
    shippingAddress: '12 MG Road, Bengaluru, Karnataka 560001',
    paymentMethod: 'DemoPay UPI',
    timeline: [
      { status: 'placed', timestamp: daysAgo(14), note: 'Order placed' },
      { status: 'confirmed', timestamp: daysAgo(14), note: 'Payment verified (simulated)' },
      { status: 'processing', timestamp: daysAgo(13), note: 'Packing started' },
      { status: 'shipped', timestamp: daysAgo(12), note: 'Shipped via DemoExpress' },
      { status: 'delivered', timestamp: daysAgo(10), note: 'Delivered successfully' },
    ],
    createdAt: daysAgo(14),
  },
  {
    id: 'ORD-1002', customerId: 'cust-002', customerName: 'Priya Patel', customerEmail: 'priya.patel@demo.store',
    items: [
      { productId: 'p-010', name: 'LED Headlight Conversion Kit', price: 2200, quantity: 1, image: '' },
    ],
    subtotal: 2200, shipping: 0, tax: 396, total: 2596,
    status: 'shipped',
    shippingAddress: '45 Park Street, Kolkata, West Bengal 700016',
    paymentMethod: 'DemoPay Card',
    timeline: [
      { status: 'placed', timestamp: daysAgo(5), note: 'Order placed' },
      { status: 'confirmed', timestamp: daysAgo(5), note: 'Payment verified (simulated)' },
      { status: 'processing', timestamp: daysAgo(4), note: 'Packing started' },
      { status: 'shipped', timestamp: daysAgo(3), note: 'Shipped via DemoExpress' },
    ],
    createdAt: daysAgo(5),
  },
  {
    id: 'ORD-1003', customerId: 'cust-003', customerName: 'Amit Kumar', customerEmail: 'amit.kumar@demo.store',
    items: [
      { productId: 'p-013', name: 'Front Shock Absorber Pair', price: 3600, quantity: 1, image: '' },
      { productId: 'p-016', name: 'Steering Rack Boot Kit', price: 450, quantity: 2, image: '' },
    ],
    subtotal: 4500, shipping: 0, tax: 810, total: 5310,
    status: 'processing',
    shippingAddress: '78 Anna Salai, Chennai, Tamil Nadu 600002',
    paymentMethod: 'DemoPay UPI',
    timeline: [
      { status: 'placed', timestamp: daysAgo(2), note: 'Order placed' },
      { status: 'confirmed', timestamp: daysAgo(2), note: 'Payment verified (simulated)' },
      { status: 'processing', timestamp: daysAgo(1), note: 'Packing started' },
    ],
    createdAt: daysAgo(2),
  },
  {
    id: 'ORD-1004', customerId: 'cust-004', customerName: 'Sneha Reddy', customerEmail: 'sneha.reddy@demo.store',
    items: [
      { productId: 'p-021', name: 'Premium Leather Seat Cover Set', price: 8500, quantity: 1, image: '' },
      { productId: 'p-024', name: 'Car Dash Camera 1080p', price: 3400, quantity: 1, image: '' },
    ],
    subtotal: 11900, shipping: 0, tax: 2142, total: 14042,
    status: 'confirmed',
    shippingAddress: '23 Jubilee Hills, Hyderabad, Telangana 500033',
    paymentMethod: 'DemoPay Card',
    timeline: [
      { status: 'placed', timestamp: daysAgo(1), note: 'Order placed' },
      { status: 'confirmed', timestamp: daysAgo(1), note: 'Payment verified (simulated)' },
    ],
    createdAt: daysAgo(1),
  },
  {
    id: 'ORD-1005', customerId: 'cust-005', customerName: 'Vikram Singh', customerEmail: 'vikram.singh@demo.store',
    items: [
      { productId: 'p-001', name: 'Performance Piston Assembly Kit', price: 3450, quantity: 1, image: '' },
      { productId: 'p-003', name: 'Cylinder Head Gasket Set', price: 980, quantity: 1, image: '' },
      { productId: 'p-018', name: 'Spin-On Engine Oil Filter', price: 280, quantity: 2, image: '' },
    ],
    subtotal: 4990, shipping: 0, tax: 898, total: 5888,
    status: 'delivered',
    shippingAddress: '56 Sector 17, Chandigarh 160017',
    paymentMethod: 'DemoPay Wallet',
    timeline: [
      { status: 'placed', timestamp: daysAgo(20), note: 'Order placed' },
      { status: 'confirmed', timestamp: daysAgo(20), note: 'Payment verified (simulated)' },
      { status: 'processing', timestamp: daysAgo(19), note: 'Packing started' },
      { status: 'shipped', timestamp: daysAgo(18), note: 'Shipped via DemoExpress' },
      { status: 'delivered', timestamp: daysAgo(15), note: 'Delivered successfully' },
    ],
    createdAt: daysAgo(20),
  },
  {
    id: 'ORD-1006', customerId: 'cust-006', customerName: 'Meera Nair', customerEmail: 'meera.nair@demo.store',
    items: [
      { productId: 'p-022', name: 'Alloy Wheel Set 15-inch', price: 18000, quantity: 1, image: '' },
    ],
    subtotal: 18000, shipping: 499, tax: 3240, total: 21739,
    status: 'placed',
    shippingAddress: '90 Marine Drive, Kochi, Kerala 682001',
    paymentMethod: 'DemoPay Card',
    timeline: [
      { status: 'placed', timestamp: daysAgo(0), note: 'Order placed' },
    ],
    createdAt: daysAgo(0),
  },
];

import type { BulkOrder, BulkEnquiry, Account } from '../types';

function daysAgo(d: number): string {
  return new Date(Date.now() - d * 86400000).toISOString();
}

export const SEED_ACCOUNTS: Account[] = [
  { id: 'acc-1', companyName: 'Meridian Fabrication Works', contactPerson: 'Vikram Shah', email: 'vikram@demo-mfw.com', phone: '+91 22 4567 1001', accountTier: 'enterprise', creditLimit: 500000, city: 'Mumbai', createdAt: daysAgo(400) },
  { id: 'acc-2', companyName: 'Coastal Builders Supply', contactPerson: 'Anjali Nair', email: 'anjali@demo-cbs.com', phone: '+91 484 235 1002', accountTier: 'preferred', creditLimit: 200000, city: 'Kochi', createdAt: daysAgo(210) },
  { id: 'acc-3', companyName: 'Northline Electricals', contactPerson: 'Harpreet Singh', email: 'harpreet@demo-nle.com', phone: '+91 172 456 1003', accountTier: 'standard', creditLimit: 75000, city: 'Chandigarh', createdAt: daysAgo(60) },
];

export const SEED_ORDERS: BulkOrder[] = [
  {
    id: 'WO-9001', orderNumber: 'WO-9001', accountId: 'acc-1', companyName: 'Meridian Fabrication Works',
    items: [
      { productId: 'wp-003', sku: 'HX-DR-18V-C', name: 'Hexacore 18V Cordless Drill Driver', unitPrice: 5950, quantity: 10 },
      { productId: 'wp-007', sku: 'BR-HLM-STD', name: 'Industrial Safety Helmet (Class E)', unitPrice: 370, quantity: 100 },
    ],
    subtotal: 96500, status: 'processing', poNumber: 'PO-MFW-2291',
    createdAt: daysAgo(6), updatedAt: daysAgo(2),
  },
  {
    id: 'WO-9002', orderNumber: 'WO-9002', accountId: 'acc-2', companyName: 'Coastal Builders Supply',
    items: [
      { productId: 'wp-014', sku: 'BR-SHV-4T', name: 'Steel Storage Shelving Unit (4-Tier)', unitPrice: 5200, quantity: 10 },
    ],
    subtotal: 52000, status: 'shipped', poNumber: 'PO-CBS-0147',
    createdAt: daysAgo(12), updatedAt: daysAgo(4),
  },
  {
    id: 'WO-9003', orderNumber: 'WO-9003', accountId: 'acc-3', companyName: 'Northline Electricals',
    items: [
      { productId: 'wp-010', sku: 'HX-CBL-3C25', name: 'Industrial Power Cable 3-Core 2.5mm² (100m)', unitPrice: 7700, quantity: 10 },
      { productId: 'wp-011', sku: 'FI-MCB-32A', name: 'MCB Circuit Breaker 32A Single Pole (Pack of 10)', unitPrice: 2200, quantity: 20 },
    ],
    subtotal: 121000, status: 'pending', poNumber: 'PO-NLE-0066',
    createdAt: daysAgo(1), updatedAt: daysAgo(1),
  },
];

export const SEED_ENQUIRIES: BulkEnquiry[] = [
  {
    id: 'WE-7001', reference: 'WE-7001', companyName: 'Pinnacle Infra Projects', contactPerson: 'Rakesh Oberoi',
    email: 'rakesh@demo-pip.com', phone: '+91 80 2345 7001', productName: 'LED High Bay Warehouse Light 150W',
    quantity: 60, message: 'Need a quote for 60 units for a new warehouse fit-out, plus installation lead time.',
    status: 'in-progress', createdAt: daysAgo(3),
  },
];

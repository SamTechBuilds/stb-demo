import type { Customer } from '../types';

function daysAgo(d: number): string {
  return new Date(Date.now() - d * 86400000).toISOString();
}

export const SEED_CUSTOMERS: Customer[] = [
  {
    id: 'cust-001', name: 'Rahul Sharma', email: 'rahul.sharma@demo.store',
    phone: '+91 98765 43210', address: '12 MG Road', city: 'Bengaluru', state: 'Karnataka', pincode: '560001',
    createdAt: daysAgo(180),
  },
  {
    id: 'cust-002', name: 'Priya Patel', email: 'priya.patel@demo.store',
    phone: '+91 87654 32109', address: '45 Park Street', city: 'Kolkata', state: 'West Bengal', pincode: '700016',
    createdAt: daysAgo(120),
  },
  {
    id: 'cust-003', name: 'Amit Kumar', email: 'amit.kumar@demo.store',
    phone: '+91 76543 21098', address: '78 Anna Salai', city: 'Chennai', state: 'Tamil Nadu', pincode: '600002',
    createdAt: daysAgo(90),
  },
  {
    id: 'cust-004', name: 'Sneha Reddy', email: 'sneha.reddy@demo.store',
    phone: '+91 65432 10987', address: '23 Jubilee Hills', city: 'Hyderabad', state: 'Telangana', pincode: '500033',
    createdAt: daysAgo(60),
  },
  {
    id: 'cust-005', name: 'Vikram Singh', email: 'vikram.singh@demo.store',
    phone: '+91 54321 09876', address: '56 Sector 17', city: 'Chandigarh', state: 'Chandigarh', pincode: '160017',
    createdAt: daysAgo(45),
  },
  {
    id: 'cust-006', name: 'Meera Nair', email: 'meera.nair@demo.store',
    phone: '+91 43210 98765', address: '90 Marine Drive', city: 'Kochi', state: 'Kerala', pincode: '682001',
    createdAt: daysAgo(30),
  },
];

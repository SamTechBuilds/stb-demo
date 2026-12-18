import type { Customer, TestDriveBooking, DealershipEnquiry } from '../types';

const now = new Date();
function daysAgo(d: number): string {
  return new Date(now.getTime() - d * 86400000).toISOString();
}

export const SEED_CUSTOMERS: Customer[] = [
  { id: 'cust-01', name: 'Rahul Mehta', email: 'rahul.mehta@example.com', phone: '+91 90000 11111', createdAt: daysAgo(40) },
  { id: 'cust-02', name: 'Priya Nair', email: 'priya.nair@example.com', phone: '+91 90000 22222', createdAt: daysAgo(25) },
  { id: 'cust-03', name: 'Arjun Kapoor', email: 'arjun.kapoor@example.com', phone: '+91 90000 33333', createdAt: daysAgo(10) },
];

export const SEED_BOOKINGS: TestDriveBooking[] = [
  {
    id: 'bk-01', reference: 'TD-DEMO01', vehicleId: 'v-002', vehicleName: 'Velora GT Sport',
    name: 'Rahul Mehta', email: 'rahul.mehta@example.com', phone: '+91 90000 11111',
    preferredDate: daysAgo(-3).slice(0, 10), location: 'MotorDealer — City Centre',
    notes: 'Would like to compare with the Terrak X Adventure if possible.',
    status: 'confirmed', createdAt: daysAgo(5),
  },
  {
    id: 'bk-02', reference: 'TD-DEMO02', vehicleId: 'v-010', vehicleName: 'Terrak Overland',
    name: 'Priya Nair', email: 'priya.nair@example.com', phone: '+91 90000 22222',
    preferredDate: daysAgo(-1).slice(0, 10), location: 'MotorDealer — Highway Showroom',
    status: 'requested', createdAt: daysAgo(2),
  },
];

export const SEED_ENQUIRIES: DealershipEnquiry[] = [
  {
    id: 'enq-01', reference: 'ENQ-DEMO01', name: 'Arjun Kapoor', email: 'arjun.kapoor@example.com',
    phone: '+91 90000 33333', interestedIn: 'Alcova Vantis', message: 'Interested in exchange options for my current sedan.',
    status: 'contacted', createdAt: daysAgo(6),
  },
];

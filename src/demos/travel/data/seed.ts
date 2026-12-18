import type { Booking } from '@/demos/travel/types';

const now = Date.now();
const days = (n: number) => new Date(now - n * 86400000).toISOString();

export const SEED_BOOKINGS: Booking[] = [
  {
    id: 'bk-1', reference: 'TM-5G8K2N', tripId: 't-01', tripName: 'Serengeti Migration Safari',
    travelers: 2, preferredMonth: 'August', travelerName: 'Monica Hale (Demo Traveler)', travelerEmail: 'monica.hale@example.com', travelerPhone: '555-0101',
    notes: 'Celebrating a 10th anniversary — would love a special touch if possible.', total: 8400, status: 'confirmed', createdAt: days(5),
  },
  {
    id: 'bk-2', reference: 'TM-9P1Q7R', tripId: 't-03', tripName: 'Himalayan Monastery Trail',
    travelers: 1, preferredMonth: 'October', travelerName: 'Tom Alvarez (Demo Traveler)', travelerEmail: 'tom.alvarez@example.com', travelerPhone: '555-0102',
    notes: 'Solo traveler, moderate fitness level.', total: 3900, status: 'inquiry', createdAt: days(1),
  },
];

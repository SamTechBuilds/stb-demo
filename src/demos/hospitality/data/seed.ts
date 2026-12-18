import type { Booking, Enquiry } from '@/demos/hospitality/types';

const now = Date.now();
const days = (n: number) => new Date(now + n * 86400000).toISOString();

export const SEED_BOOKINGS: Booking[] = [
  {
    id: 'bk-1', reference: 'STY-7F2A91', hotelId: 'h-01', hotelName: 'The Aldermoor', roomId: 'rm-0102', roomName: 'Lakeview Suite',
    checkIn: days(10), checkOut: days(14), guests: 2, nights: 4, total: 3120,
    guestName: 'Monica Hale (Demo Guest)', guestEmail: 'monica.hale@example.com', guestPhone: '555-0101',
    status: 'confirmed', createdAt: days(-3),
  },
  {
    id: 'bk-2', reference: 'STY-C19D4E', hotelId: 'h-04', hotelName: 'Nine Pines Onsen', roomId: 'rm-0402', roomName: 'Private Onsen Suite',
    checkIn: days(30), checkOut: days(33), guests: 2, nights: 3, total: 2160,
    guestName: 'Tom Alvarez (Demo Guest)', guestEmail: 'tom.alvarez@example.com', guestPhone: '555-0102',
    status: 'pending', createdAt: days(-1),
  },
];

export const SEED_ENQUIRIES: Enquiry[] = [
  { id: 'en-1', name: 'Jordan Lee (Demo)', email: 'jordan.lee@example.com', message: 'Interested in a private buyout of Palmetto Reef for a small wedding party.', status: 'new', createdAt: days(-2) },
];

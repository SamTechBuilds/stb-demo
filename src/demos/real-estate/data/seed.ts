import type { Inquiry } from '@/demos/real-estate/types';

const now = Date.now();
const days = (n: number) => new Date(now - n * 86400000).toISOString();
const future = (n: number) => new Date(now + n * 86400000).toISOString().slice(0, 10);

export const SEED_INQUIRIES: Inquiry[] = [
  { id: 'inq-1', reference: 'PH-A1B2C3', propertyId: 'pr-01', propertyTitle: 'Cliffside Modern Villa', name: 'Monica Hale (Demo Client)', email: 'monica.hale@example.com', phone: '555-0101', preferredDate: future(5), message: 'Interested in a private viewing next week.', status: 'scheduled', createdAt: days(3) },
  { id: 'inq-2', reference: 'PH-D4E5F6', propertyId: 'pr-03', propertyTitle: 'Westbrook Georgian Estate', name: 'Tom Alvarez (Demo Client)', email: 'tom.alvarez@example.com', phone: '555-0102', preferredDate: future(2), message: 'Can you share recent comparable sales in the area?', status: 'new', createdAt: days(1) },
];

import type { Lead } from '@/demos/professional/types';

const now = Date.now();
const days = (n: number) => new Date(now - n * 86400000).toISOString();

export const SEED_LEADS: Lead[] = [
  {
    id: 'ld-1', reference: 'PC-9K2L4T', name: 'Monica Hale (Demo Contact)', company: 'Haverford Industrial Group', email: 'monica.hale@example.com', phone: '555-0101',
    serviceInterest: 'Strategy & Transformation', message: 'Looking for support redesigning our operating model ahead of a planned divestiture.',
    status: 'qualified', createdAt: days(6),
  },
  {
    id: 'ld-2', reference: 'PC-3R7P1Q', name: 'Tom Alvarez (Demo Contact)', company: 'Alvarez & Finch Retail', email: 'tom.alvarez@example.com', phone: '555-0102',
    serviceInterest: 'Data & Analytics', message: 'Interested in a demand-forecasting pilot across our top 20 SKUs.',
    status: 'new', createdAt: days(1),
  },
];

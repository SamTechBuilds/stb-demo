import type { QuoteRequest } from '@/demos/construction/types';

const now = Date.now();
const days = (n: number) => new Date(now - n * 86400000).toISOString();

export const SEED_QUOTES: QuoteRequest[] = [
  { id: 'q-1', reference: 'BC-A1B2C3', companyName: 'Monica Hale Developments (Demo)', contactName: 'Monica Hale', email: 'monica.hale@example.com', phone: '555-0101', projectType: 'Commercial', budget: '$10M–$25M', details: 'Looking to build a 4-story mixed-use retail and office building.', status: 'reviewing', createdAt: days(5) },
  { id: 'q-2', reference: 'BC-D4E5F6', companyName: 'Alvarez Property Group (Demo)', contactName: 'Tom Alvarez', email: 'tom.alvarez@example.com', phone: '555-0102', projectType: 'Residential', budget: '$25M–$50M', details: 'Mid-rise residential tower, 120 units, seeking a GC for pre-construction.', status: 'new', createdAt: days(1) },
];

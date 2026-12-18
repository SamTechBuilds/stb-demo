import type { Enrollment, Enquiry } from '@/demos/training/types';

const now = Date.now();
const days = (n: number) => new Date(now - n * 86400000).toISOString();

export const SEED_ENROLLMENTS: Enrollment[] = [
  { id: 'en-1', reference: 'SB-A1B2C3', classId: 'cls-03', classTitle: 'Modern Italian Cooking', studentName: 'Monica Hale (Demo Student)', studentEmail: 'monica.hale@example.com', status: 'active', progress: 50, enrolledAt: days(15) },
  { id: 'en-2', reference: 'SB-D4E5F6', classId: 'cls-01', classTitle: 'The Art of Negotiation', studentName: 'Tom Alvarez (Demo Student)', studentEmail: 'tom.alvarez@example.com', status: 'completed', progress: 100, enrolledAt: days(40) },
];

export const SEED_ENQUIRIES: Enquiry[] = [
  { id: 'enq-1', reference: 'SB-ENQ001', name: 'Priya Subramaniam (Demo)', email: 'priya.s@example.com', message: 'Do classes include downloadable workbooks?', status: 'new', createdAt: days(2) },
];

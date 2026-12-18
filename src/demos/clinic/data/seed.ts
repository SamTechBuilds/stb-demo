import type { Appointment, Enquiry } from '@/demos/clinic/types';

const now = Date.now();
const days = (n: number) => new Date(now - n * 86400000).toISOString();
const future = (n: number) => new Date(now + n * 86400000).toISOString().slice(0, 10);

export const SEED_APPOINTMENTS: Appointment[] = [
  { id: 'apt-1', reference: 'CF-A1B2C3', doctorId: 'dr-01', doctorName: 'Dr. Anita Reyes', departmentName: 'Cardiology', patientName: 'Monica Hale (Demo Patient)', patientPhone: '555-0101', patientEmail: 'monica.hale@example.com', patientAge: '54', reason: 'Routine cardiac follow-up', preferredDate: future(3), preferredTime: '10:00 AM', status: 'confirmed', createdAt: days(4) },
  { id: 'apt-2', reference: 'CF-D4E5F6', doctorId: 'dr-03', doctorName: 'Dr. Sarah Okafor', departmentName: 'Orthopedics', patientName: 'Tom Alvarez (Demo Patient)', patientPhone: '555-0102', patientEmail: 'tom.alvarez@example.com', patientAge: '31', reason: 'Knee pain after running', preferredDate: future(1), preferredTime: '2:30 PM', status: 'requested', createdAt: days(1) },
  { id: 'apt-3', reference: 'CF-G7H8I9', doctorId: 'dr-02', doctorName: 'Dr. Michael Tran', departmentName: 'Pediatrics', patientName: 'Lucas Bennett (Demo Patient)', patientPhone: '555-0103', patientEmail: 'parent.bennett@example.com', patientAge: '6', reason: 'Annual wellness checkup', preferredDate: future(-5), preferredTime: '9:00 AM', status: 'completed', createdAt: days(10), notes: 'Growth on track, no concerns noted.' },
  { id: 'apt-4', reference: 'CF-J1K2L3', doctorId: 'dr-05', doctorName: 'Dr. Priya Nair', departmentName: 'General Medicine', patientName: 'Grace Lindqvist (Demo Patient)', patientPhone: '555-0104', patientEmail: 'grace.l@example.com', patientAge: '42', reason: 'Persistent fatigue', preferredDate: future(5), preferredTime: '11:15 AM', status: 'confirmed', createdAt: days(2) },
];

export const SEED_ENQUIRIES: Enquiry[] = [
  { id: 'enq-1', reference: 'CF-ENQ001', name: 'Priya Subramaniam (Demo)', email: 'priya.s@example.com', phone: '555-0199', message: 'Do you accept walk-ins for general medicine on weekends?', status: 'in-progress', createdAt: days(2) },
];

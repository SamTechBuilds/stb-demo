import type { Booking, LabResult, Enquiry } from '@/demos/lab/types';

const now = Date.now();
const days = (n: number) => new Date(now - n * 86400000).toISOString();
const future = (n: number) => new Date(now + n * 86400000).toISOString().slice(0, 10);

export const SEED_BOOKINGS: Booking[] = [
  { id: 'bk-1', reference: 'LC-A1B2C3', testId: 'lt-02', testName: 'Lipid Panel', patientName: 'Monica Hale (Demo Patient)', patientEmail: 'monica.hale@example.com', patientPhone: '555-0101', locationId: 'loc-1', locationName: 'LabConnect Downtown Center', preferredDate: future(-2), preferredTime: '8:00 AM', status: 'completed', createdAt: days(6) },
  { id: 'bk-2', reference: 'LC-D4E5F6', testId: 'lt-06', testName: 'Hemoglobin A1c', patientName: 'Tom Alvarez (Demo Patient)', patientEmail: 'tom.alvarez@example.com', patientPhone: '555-0102', locationId: 'loc-2', locationName: 'LabConnect Northside Collection Point', preferredDate: future(2), preferredTime: '9:30 AM', status: 'scheduled', createdAt: days(1) },
  { id: 'bk-3', reference: 'LC-G7H8I9', testId: 'lt-01', testName: 'Complete Blood Count (CBC)', patientName: 'Grace Lindqvist (Demo Patient)', patientEmail: 'grace.l@example.com', patientPhone: '555-0104', locationId: 'loc-1', locationName: 'LabConnect Downtown Center', preferredDate: future(0), preferredTime: '7:30 AM', status: 'sample-collected', createdAt: days(3) },
];

export const SEED_RESULTS: LabResult[] = [
  {
    id: 'res-1',
    bookingReference: 'LC-A1B2C3',
    testName: 'Lipid Panel',
    patientEmail: 'monica.hale@example.com',
    patientName: 'Monica Hale (Demo Patient)',
    reportedAt: days(4),
    summary: 'Demonstration data only. Values are within normal range overall, with slightly elevated LDL cholesterol.',
    values: [
      { parameter: 'Total Cholesterol', value: '198', unit: 'mg/dL', referenceRange: '< 200', flag: 'normal' },
      { parameter: 'LDL', value: '132', unit: 'mg/dL', referenceRange: '< 130', flag: 'high' },
      { parameter: 'HDL', value: '52', unit: 'mg/dL', referenceRange: '> 40', flag: 'normal' },
      { parameter: 'Triglycerides', value: '110', unit: 'mg/dL', referenceRange: '< 150', flag: 'normal' },
    ],
  },
];

export const SEED_ENQUIRIES: Enquiry[] = [
  { id: 'enq-1', reference: 'LC-ENQ001', name: 'Dana Whitfield (Demo)', email: 'dana.w@example.com', message: 'Do I need to fast before a basic metabolic panel?', status: 'new', createdAt: days(1) },
];

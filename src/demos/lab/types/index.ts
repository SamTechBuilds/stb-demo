export interface LabTest {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  turnaround: string;
  fastingRequired: boolean;
  price: number;
  sampleType: string;
  parameters: string[];
}

export interface LabLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  hours: string;
}

export type BookingStatus = 'scheduled' | 'sample-collected' | 'in-progress' | 'completed' | 'cancelled';

export interface Booking {
  id: string;
  reference: string;
  testId: string;
  testName: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  locationId: string;
  locationName: string;
  preferredDate: string;
  preferredTime: string;
  status: BookingStatus;
  createdAt: string;
}

export interface ResultValue {
  parameter: string;
  value: string;
  unit: string;
  referenceRange: string;
  flag: 'normal' | 'high' | 'low';
}

export interface LabResult {
  id: string;
  bookingReference: string;
  testName: string;
  patientEmail: string;
  patientName: string;
  reportedAt: string;
  values: ResultValue[];
  summary: string;
}

export type EnquiryStatus = 'new' | 'in-progress' | 'resolved';

export interface Enquiry {
  id: string;
  reference: string;
  name: string;
  email: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

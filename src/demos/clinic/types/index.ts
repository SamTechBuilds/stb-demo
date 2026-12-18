export interface Department {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Doctor {
  id: string;
  slug: string;
  name: string;
  departmentId: string;
  specialty: string;
  qualifications: string;
  experienceYears: number;
  languages: string[];
  bio: string;
  image: string;
  rating: number;
  availableDays: string[];
  consultationFee: number;
}

export type AppointmentStatus = 'requested' | 'confirmed' | 'completed' | 'cancelled';

export interface Appointment {
  id: string;
  reference: string;
  doctorId: string;
  doctorName: string;
  departmentName: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  patientAge: string;
  reason: string;
  preferredDate: string;
  preferredTime: string;
  status: AppointmentStatus;
  createdAt: string;
  notes?: string;
}

export type EnquiryStatus = 'new' | 'in-progress' | 'resolved';

export interface Enquiry {
  id: string;
  reference: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

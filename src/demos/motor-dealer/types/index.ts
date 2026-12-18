export type VehicleKind = 'motorcycle' | 'car';
export type VehicleCondition = 'new' | 'used';
export type VehicleStatus = 'available' | 'reserved' | 'sold';

export interface Vehicle {
  id: string;
  slug: string;
  name: string;
  brand: string;
  kind: VehicleKind;
  category: string; // e.g. Cruiser, Sport, Adventure, SUV, Sedan
  condition: VehicleCondition;
  year: number;
  price: number;
  mileageKm?: number; // only meaningful for used
  color: string;
  images: string[];
  description: string;
  specifications: Record<string, string>;
  features: string[];
  status: VehicleStatus;
  featured: boolean;
  createdAt: string;
}

export type BookingStatus = 'requested' | 'confirmed' | 'completed' | 'cancelled';

export interface TestDriveBooking {
  id: string;
  reference: string;
  vehicleId: string;
  vehicleName: string;
  name: string;
  email: string;
  phone: string;
  preferredDate: string;
  location: string;
  notes?: string;
  status: BookingStatus;
  createdAt: string;
}

export type EnquiryStatus = 'new' | 'contacted' | 'closed';

export interface DealershipEnquiry {
  id: string;
  reference: string;
  name: string;
  email: string;
  phone: string;
  interestedIn?: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
}

export interface DealerLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  hours: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface Trip {
  id: string;
  slug: string;
  name: string;
  region: string;
  continent: string;
  durationDays: number;
  pricePerPerson: number;
  difficulty: 'Easy' | 'Moderate' | 'Challenging';
  tagline: string;
  description: string;
  heroImage: string;
  gallery: string[];
  highlights: string[];
  itinerary: ItineraryDay[];
  featured: boolean;
}

export type BookingStatus = 'inquiry' | 'confirmed' | 'deposit-paid' | 'cancelled';

export interface Booking {
  id: string;
  reference: string;
  tripId: string;
  tripName: string;
  travelers: number;
  preferredMonth: string;
  travelerName: string;
  travelerEmail: string;
  travelerPhone: string;
  notes: string;
  total: number;
  status: BookingStatus;
  createdAt: string;
}

export interface RoomType {
  id: string;
  name: string;
  description: string;
  pricePerNight: number;
  maxGuests: number;
  size: string;
  amenities: string[];
  image: string;
}

export interface Hotel {
  id: string;
  slug: string;
  name: string;
  location: string;
  country: string;
  tagline: string;
  description: string;
  rating: number;
  heroImage: string;
  gallery: string[];
  amenities: string[];
  rooms: RoomType[];
  featured: boolean;
}

export type BookingStatus = 'confirmed' | 'pending' | 'cancelled' | 'completed';

export interface Booking {
  id: string;
  reference: string;
  hotelId: string;
  hotelName: string;
  roomId: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  total: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  status: BookingStatus;
  createdAt: string;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  message: string;
  status: 'new' | 'responded';
  createdAt: string;
}

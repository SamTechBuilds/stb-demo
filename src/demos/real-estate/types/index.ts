export interface Agent {
  id: string;
  name: string;
  title: string;
  phone: string;
  email: string;
  image: string;
}

export type PropertyType = 'House' | 'Apartment' | 'Villa' | 'Penthouse' | 'Estate';
export type ListingStatus = 'for-sale' | 'for-rent' | 'sold' | 'pending';

export interface Property {
  id: string;
  slug: string;
  title: string;
  type: PropertyType;
  status: ListingStatus;
  price: number;
  city: string;
  neighborhood: string;
  beds: number;
  baths: number;
  sqft: number;
  description: string;
  features: string[];
  images: string[];
  agentId: string;
  featured: boolean;
}

export type InquiryStatus = 'new' | 'contacted' | 'scheduled' | 'closed';

export interface Inquiry {
  id: string;
  reference: string;
  propertyId: string;
  propertyTitle: string;
  name: string;
  email: string;
  phone: string;
  preferredDate: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
}

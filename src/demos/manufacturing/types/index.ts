export interface MfgProduct {
  id: string;
  name: string;
  slug: string;
  sku: string;
  category: string;
  description: string;
  price: number; // indicative base price in INR
  images: string[];
  specifications: Record<string, string>;
  variants: string[];
  applications: string[];
  status: 'available' | 'made-to-order' | 'discontinued';
  featured: boolean;
  createdAt: string;
}

export interface MfgCategory {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
}

export type RfqStatus = 'new' | 'reviewing' | 'quoted' | 'accepted' | 'rejected' | 'closed';
export type RfqPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Rfq {
  id: string;
  rfqNumber: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  industry: string;
  productCategory: string;
  productName: string;
  quantity: number;
  unit: string;
  deliveryLocation: string;
  deliveryTimeline: string;
  technicalRequirements: string;
  additionalNotes: string;
  status: RfqStatus;
  priority: RfqPriority;
  internalNotes: string;
  assignedRep: string;
  createdAt: string;
  updatedAt: string;
}

export const SALES_REPS = ['Unassigned', 'Priya Nathan', 'Arjun Mehta', 'Kavitha Rao', 'Dev Srinivasan'] as const;

export interface MfgCustomer {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  industry: string;
  city: string;
  status: 'active' | 'prospect' | 'inactive';
  createdAt: string;
}

export interface MfgCapability {
  id: string;
  name: string;
  description: string;
  icon: string;
  features: string[];
}

export interface MfgIndustry {
  id: string;
  name: string;
  description: string;
  icon: string;
}

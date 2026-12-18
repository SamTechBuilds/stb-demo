export interface Service {
  id: string;
  slug: string;
  name: string;
  summary: string;
  description: string;
  deliverables: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  sector: string;
  summary: string;
  result: string;
  image: string;
}

export interface Expert {
  id: string;
  name: string;
  title: string;
  practice: string;
  bio: string;
  image: string;
}

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'closed';

export interface Lead {
  id: string;
  reference: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  serviceInterest: string;
  message: string;
  status: LeadStatus;
  createdAt: string;
}

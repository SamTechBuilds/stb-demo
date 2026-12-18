export interface Milestone {
  label: string;
  date: string;
  complete: boolean;
}

export type ProjectStatus = 'completed' | 'in-progress' | 'planning';
export type ProjectSector = 'Commercial' | 'Residential' | 'Infrastructure' | 'Industrial' | 'Institutional';

export interface Project {
  id: string;
  slug: string;
  name: string;
  sector: ProjectSector;
  status: ProjectStatus;
  location: string;
  client: string;
  value: number;
  sqft: number;
  description: string;
  scope: string[];
  milestones: Milestone[];
  images: string[];
  featured: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  years: number;
  image: string;
}

export type QuoteStatus = 'new' | 'reviewing' | 'quoted' | 'closed';

export interface QuoteRequest {
  id: string;
  reference: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  details: string;
  status: QuoteStatus;
  createdAt: string;
}

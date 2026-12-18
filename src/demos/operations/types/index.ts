export type TicketPriority = 'low' | 'medium' | 'high' | 'critical';
export type TicketStatus = 'open' | 'in-progress' | 'resolved' | 'closed';
export type TicketCategory = 'Incident' | 'Service Request' | 'Access & Permissions' | 'Hardware' | 'Software' | 'Network';

export interface Agent {
  id: string;
  name: string;
  team: string;
  avatarColor: string;
  activeTickets: number;
}

export interface Ticket {
  id: string;
  reference: string;
  subject: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  requesterName: string;
  requesterEmail: string;
  assignedAgentId: string | null;
  slaHours: number;
  createdAt: string;
  updatedAt: string;
}

export interface Incident {
  id: string;
  title: string;
  severity: 'sev1' | 'sev2' | 'sev3';
  status: 'investigating' | 'identified' | 'monitoring' | 'resolved';
  affectedSystems: string[];
  startedAt: string;
  updates: { time: string; note: string }[];
}

import type { Agent } from '@/demos/operations/types';

export const AGENTS: Agent[] = [
  { id: 'ag-01', name: 'Priya Anand', team: 'IT Support', avatarColor: '#06b6d4', activeTickets: 4 },
  { id: 'ag-02', name: 'Marcus Feld', team: 'Infrastructure', avatarColor: '#6366f1', activeTickets: 3 },
  { id: 'ag-03', name: 'Lena Osei', team: 'Network Ops', avatarColor: '#f59e0b', activeTickets: 2 },
  { id: 'ag-04', name: 'Daniel Cho', team: 'Security', avatarColor: '#ef4444', activeTickets: 5 },
];

export const CATEGORIES = ['Incident', 'Service Request', 'Access & Permissions', 'Hardware', 'Software', 'Network'] as const;

import type { Ticket, Incident } from '@/demos/operations/types';

const now = Date.now();
const hoursAgo = (n: number) => new Date(now - n * 3600000).toISOString();

export const SEED_TICKETS: Ticket[] = [
  {
    id: 'tk-1', reference: 'ST-10234', subject: 'VPN disconnects every few minutes', description: 'Since this morning, my VPN connection drops roughly every 5-10 minutes while working remotely.',
    category: 'Network', priority: 'high', status: 'in-progress', requesterName: 'Monica Hale (Demo Requester)', requesterEmail: 'monica.hale@example.com',
    assignedAgentId: 'ag-03', slaHours: 8, createdAt: hoursAgo(5), updatedAt: hoursAgo(1),
  },
  {
    id: 'tk-2', reference: 'ST-10235', subject: 'Request access to Finance shared drive', description: 'I was onboarded last week to the Finance team and still don\'t have access to the shared drive.',
    category: 'Access & Permissions', priority: 'medium', status: 'open', requesterName: 'Tom Alvarez (Demo Requester)', requesterEmail: 'tom.alvarez@example.com',
    assignedAgentId: null, slaHours: 24, createdAt: hoursAgo(20), updatedAt: hoursAgo(20),
  },
  {
    id: 'tk-3', reference: 'ST-10198', subject: 'Laptop won\'t boot past login screen', description: 'My laptop hangs on the login screen after the latest OS update.',
    category: 'Hardware', priority: 'critical', status: 'resolved', requesterName: 'Dana Reyes (Demo Requester)', requesterEmail: 'dana.reyes@example.com',
    assignedAgentId: 'ag-02', slaHours: 4, createdAt: hoursAgo(72), updatedAt: hoursAgo(68),
  },
];

export const SEED_INCIDENTS: Incident[] = [
  {
    id: 'in-1', title: 'Elevated error rates on customer billing API', severity: 'sev2', status: 'monitoring',
    affectedSystems: ['Billing API', 'Customer Portal'], startedAt: hoursAgo(6),
    updates: [
      { time: hoursAgo(6), note: 'Issue detected via automated alerting — elevated 5xx rates on the billing API.' },
      { time: hoursAgo(4), note: 'Root cause identified as a database connection pool exhaustion.' },
      { time: hoursAgo(2), note: 'Fix deployed. Error rates returning to baseline — continuing to monitor.' },
    ],
  },
];

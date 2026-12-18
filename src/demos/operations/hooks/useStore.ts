import { useCallback, useSyncExternalStore } from 'react';
import type { Ticket, TicketCategory, TicketPriority, Incident } from '@/demos/operations/types';
import { AGENTS, SEED_TICKETS, SEED_INCIDENTS } from '@/demos/operations/data';
import { storageGet as read_, storageSet as write_ } from '@/shared/utils/storage';

const KEYS = { tickets: 'st.tickets', incidents: 'st.incidents' } as const;

type Listener = () => void;
const listeners = new Set<Listener>();
function subscribe(cb: Listener) { listeners.add(cb); return () => listeners.delete(cb); }
function emit() { listeners.forEach((l) => l()); }
let revision = 0;
function getSnapshot() { return revision; }

function read<T>(key: string, fallback: T): T {
  return read_<T>(key) ?? fallback;
}
function write<T>(key: string, value: T) {
  write_(key, value);
  revision++;
  emit();
}

function ensureSeeded() {
  if (!read_(KEYS.tickets)) {
    write_(KEYS.tickets, SEED_TICKETS);
    write_(KEYS.incidents, SEED_INCIDENTS);
  }
}
ensureSeeded();

function nextTicketRef(existing: Ticket[]) {
  const max = existing.reduce((m, t) => {
    const n = parseInt(t.reference.replace('ST-', ''), 10);
    return Number.isFinite(n) ? Math.max(m, n) : m;
  }, 10235);
  return `ST-${max + 1}`;
}

export function useStore() {
  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const tickets = read(KEYS.tickets, SEED_TICKETS);
  const incidents = read(KEYS.incidents, SEED_INCIDENTS);

  const submitTicket = useCallback((input: {
    subject: string; description: string; category: TicketCategory; priority: TicketPriority;
    requesterName: string; requesterEmail: string;
  }) => {
    const slaMap: Record<TicketPriority, number> = { critical: 4, high: 8, medium: 24, low: 48 };
    const ticket: Ticket = {
      id: `tk-${Date.now()}`,
      reference: nextTicketRef(tickets),
      status: 'open',
      assignedAgentId: null,
      slaHours: slaMap[input.priority],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...input,
    };
    write(KEYS.tickets, [ticket, ...tickets]);
    return ticket;
  }, [tickets]);

  const updateTicket = useCallback((id: string, patch: Partial<Pick<Ticket, 'status' | 'assignedAgentId' | 'priority'>>) => {
    write(KEYS.tickets, tickets.map((t) => (t.id === id ? { ...t, ...patch, updatedAt: new Date().toISOString() } : t)));
  }, [tickets]);

  const updateIncidentStatus = useCallback((id: string, status: Incident['status']) => {
    write(KEYS.incidents, incidents.map((i) => (i.id === id ? { ...i, status } : i)));
  }, [incidents]);

  const resetDemo = useCallback(() => {
    write(KEYS.tickets, SEED_TICKETS);
    write(KEYS.incidents, SEED_INCIDENTS);
  }, []);

  return { agents: AGENTS, tickets, submitTicket, updateTicket, incidents, updateIncidentStatus, resetDemo };
}

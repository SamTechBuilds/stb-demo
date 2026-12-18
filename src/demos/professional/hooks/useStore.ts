import { useCallback, useSyncExternalStore } from 'react';
import type { Lead, LeadStatus } from '@/demos/professional/types';
import { SERVICES, CASE_STUDIES, EXPERTS, SEED_LEADS } from '@/demos/professional/data';
import { storageGet as read_, storageSet as write_ } from '@/shared/utils/storage';

const KEYS = { leads: 'pc.leads' } as const;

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
  if (!read_(KEYS.leads)) write_(KEYS.leads, SEED_LEADS);
}
ensureSeeded();

function genRef(prefix: string) {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}`;
}

export function useStore() {
  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const leads = read(KEYS.leads, SEED_LEADS);

  const submitLead = useCallback((input: { name: string; company: string; email: string; phone: string; serviceInterest: string; message: string }) => {
    const lead: Lead = { id: `ld-${Date.now()}`, reference: genRef('PC'), status: 'new', createdAt: new Date().toISOString(), ...input };
    write(KEYS.leads, [lead, ...leads]);
    return lead;
  }, [leads]);

  const updateLeadStatus = useCallback((id: string, status: LeadStatus) => {
    write(KEYS.leads, leads.map((l) => (l.id === id ? { ...l, status } : l)));
  }, [leads]);

  const resetDemo = useCallback(() => {
    write(KEYS.leads, SEED_LEADS);
  }, []);

  return { services: SERVICES, caseStudies: CASE_STUDIES, experts: EXPERTS, leads, submitLead, updateLeadStatus, resetDemo };
}

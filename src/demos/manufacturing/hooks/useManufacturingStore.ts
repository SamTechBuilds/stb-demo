import { useCallback, useSyncExternalStore } from 'react';
import type { MfgProduct, MfgCustomer, Rfq, RfqStatus, RfqPriority } from '../types';
import { PRODUCTS, SEED_RFQS, SEED_CUSTOMERS } from '../data';
import { storageGet, storageSet } from '@/shared/utils/storage';
import { generateId } from '@/shared/utils/format';

const KEYS = {
  products: 'mfg.products',
  rfqs: 'mfg.rfqs',
  customers: 'mfg.customers',
} as const;

type Listener = () => void;
const listeners = new Set<Listener>();
function subscribe(cb: Listener) { listeners.add(cb); return () => listeners.delete(cb); }
function emit() { listeners.forEach((l) => l()); }
let revision = 0;
function getSnapshot() { return revision; }

function read<T>(key: string, fallback: T): T {
  return storageGet<T>(key) ?? fallback;
}
function write<T>(key: string, value: T) {
  storageSet(key, value);
  revision++;
  emit();
}

function ensureSeeded() {
  if (!storageGet(KEYS.products)) {
    storageSet(KEYS.products, PRODUCTS);
    storageSet(KEYS.rfqs, SEED_RFQS);
    storageSet(KEYS.customers, SEED_CUSTOMERS);
  }
}
ensureSeeded();

export function useManufacturingStore() {
  useSyncExternalStore(subscribe, getSnapshot);

  // ── Products ──
  const products: MfgProduct[] = read(KEYS.products, PRODUCTS);

  const getProduct = useCallback(
    (idOrSlug: string) => products.find((p) => p.id === idOrSlug || p.slug === idOrSlug),
    [products],
  );

  const updateProduct = useCallback((id: string, patch: Partial<MfgProduct>) => {
    const list = read<MfgProduct[]>(KEYS.products, []);
    write(KEYS.products, list.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }, []);

  const addProduct = useCallback((product: Omit<MfgProduct, 'id' | 'createdAt'>) => {
    const list = read<MfgProduct[]>(KEYS.products, []);
    const np: MfgProduct = { ...product, id: `mfg-${generateId()}`, createdAt: new Date().toISOString() };
    write(KEYS.products, [...list, np]);
    return np;
  }, []);

  const deleteProduct = useCallback((id: string) => {
    const list = read<MfgProduct[]>(KEYS.products, []);
    write(KEYS.products, list.filter((p) => p.id !== id));
  }, []);

  // ── RFQs ──
  const rfqs: Rfq[] = read(KEYS.rfqs, []);

  const submitRfq = useCallback((input: Omit<Rfq, 'id' | 'rfqNumber' | 'status' | 'priority' | 'internalNotes' | 'assignedRep' | 'createdAt' | 'updatedAt'>) => {
    const list = read<Rfq[]>(KEYS.rfqs, []);
    const now = new Date().toISOString();
    const rfqNumber = `RFQ-${Date.now().toString(36).toUpperCase()}`;
    const rfq: Rfq = {
      ...input,
      id: rfqNumber,
      rfqNumber,
      status: 'new',
      priority: 'medium',
      internalNotes: '',
      assignedRep: 'Unassigned',
      createdAt: now,
      updatedAt: now,
    };
    write(KEYS.rfqs, [rfq, ...list]);
    return rfq;
  }, []);

  const updateRfqStatus = useCallback((id: string, status: RfqStatus) => {
    const list = read<Rfq[]>(KEYS.rfqs, []);
    write(KEYS.rfqs, list.map((r) => (r.id === id ? { ...r, status, updatedAt: new Date().toISOString() } : r)));
  }, []);

  const updateRfqPriority = useCallback((id: string, priority: RfqPriority) => {
    const list = read<Rfq[]>(KEYS.rfqs, []);
    write(KEYS.rfqs, list.map((r) => (r.id === id ? { ...r, priority, updatedAt: new Date().toISOString() } : r)));
  }, []);

  const updateRfqNotes = useCallback((id: string, internalNotes: string) => {
    const list = read<Rfq[]>(KEYS.rfqs, []);
    write(KEYS.rfqs, list.map((r) => (r.id === id ? { ...r, internalNotes, updatedAt: new Date().toISOString() } : r)));
  }, []);

  const updateRfqAssignedRep = useCallback((id: string, assignedRep: string) => {
    const list = read<Rfq[]>(KEYS.rfqs, []);
    write(KEYS.rfqs, list.map((r) => (r.id === id ? { ...r, assignedRep, updatedAt: new Date().toISOString() } : r)));
  }, []);

  // ── Customers ──
  const customers: MfgCustomer[] = read(KEYS.customers, []);

  // ── Reset ──
  const resetDemo = useCallback(() => {
    storageSet(KEYS.products, PRODUCTS);
    storageSet(KEYS.rfqs, SEED_RFQS);
    storageSet(KEYS.customers, SEED_CUSTOMERS);
    revision++;
    emit();
  }, []);

  return {
    products, getProduct, updateProduct, addProduct, deleteProduct,
    rfqs, submitRfq, updateRfqStatus, updateRfqPriority, updateRfqNotes, updateRfqAssignedRep,
    customers,
    resetDemo,
  } as const;
}

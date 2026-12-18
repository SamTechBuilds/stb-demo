import { useCallback, useSyncExternalStore } from 'react';
import type { Inquiry, InquiryStatus } from '@/demos/real-estate/types';
import { PROPERTIES, SEED_INQUIRIES } from '@/demos/real-estate/data';
import { storageGet as read_, storageSet as write_ } from '@/shared/utils/storage';

const KEYS = {
  properties: 'ph.properties',
  inquiries: 'ph.inquiries',
  favorites: 'ph.favorites',
} as const;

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
  if (!read_(KEYS.properties)) {
    write_(KEYS.properties, PROPERTIES);
    write_(KEYS.inquiries, SEED_INQUIRIES);
    write_(KEYS.favorites, [] as string[]);
  }
}
ensureSeeded();

function genRef(prefix: string) {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}`;
}

export function useStore() {
  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const properties = read(KEYS.properties, PROPERTIES);
  const inquiries = read(KEYS.inquiries, SEED_INQUIRIES);
  const favorites = read<string[]>(KEYS.favorites, []);

  const getProperty = useCallback((slug: string) => properties.find((p) => p.slug === slug), [properties]);

  const submitInquiry = useCallback((input: Omit<Inquiry, 'id' | 'reference' | 'status' | 'createdAt'>) => {
    const inquiry: Inquiry = { ...input, id: `inq-${Date.now()}`, reference: genRef('PH'), status: 'new', createdAt: new Date().toISOString() };
    write(KEYS.inquiries, [inquiry, ...inquiries]);
    return inquiry;
  }, [inquiries]);

  const updateInquiryStatus = useCallback((id: string, status: InquiryStatus) => {
    write(KEYS.inquiries, inquiries.map((i) => (i.id === id ? { ...i, status } : i)));
  }, [inquiries]);

  const toggleFavorite = useCallback((propertyId: string) => {
    write(KEYS.favorites, favorites.includes(propertyId) ? favorites.filter((id) => id !== propertyId) : [...favorites, propertyId]);
  }, [favorites]);

  const isFavorite = useCallback((propertyId: string) => favorites.includes(propertyId), [favorites]);

  const resetDemo = useCallback(() => {
    write(KEYS.properties, PROPERTIES);
    write(KEYS.inquiries, SEED_INQUIRIES);
    write(KEYS.favorites, []);
  }, []);

  return { properties, getProperty, inquiries, submitInquiry, updateInquiryStatus, favorites, toggleFavorite, isFavorite, resetDemo };
}

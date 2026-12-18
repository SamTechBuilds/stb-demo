import { useCallback, useSyncExternalStore } from 'react';
import type { QuoteRequest, QuoteStatus } from '@/demos/construction/types';
import { PROJECTS, SEED_QUOTES } from '@/demos/construction/data';
import { storageGet as read_, storageSet as write_ } from '@/shared/utils/storage';

const KEYS = {
  projects: 'bc.projects',
  quotes: 'bc.quotes',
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
  if (!read_(KEYS.projects)) {
    write_(KEYS.projects, PROJECTS);
    write_(KEYS.quotes, SEED_QUOTES);
  }
}
ensureSeeded();

function genRef(prefix: string) {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}`;
}

export function useStore() {
  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const projects = read(KEYS.projects, PROJECTS);
  const quotes = read(KEYS.quotes, SEED_QUOTES);

  const getProject = useCallback((slug: string) => projects.find((p) => p.slug === slug), [projects]);

  const submitQuote = useCallback((input: Omit<QuoteRequest, 'id' | 'reference' | 'status' | 'createdAt'>) => {
    const quote: QuoteRequest = { ...input, id: `q-${Date.now()}`, reference: genRef('BC'), status: 'new', createdAt: new Date().toISOString() };
    write(KEYS.quotes, [quote, ...quotes]);
    return quote;
  }, [quotes]);

  const updateQuoteStatus = useCallback((id: string, status: QuoteStatus) => {
    write(KEYS.quotes, quotes.map((q) => (q.id === id ? { ...q, status } : q)));
  }, [quotes]);

  const resetDemo = useCallback(() => {
    write(KEYS.projects, PROJECTS);
    write(KEYS.quotes, SEED_QUOTES);
  }, []);

  return { projects, getProject, quotes, submitQuote, updateQuoteStatus, resetDemo };
}

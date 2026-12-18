import { useCallback, useSyncExternalStore } from 'react';
import type { Booking, BookingStatus, Enquiry, EnquiryStatus } from '@/demos/lab/types';
import { TESTS, SEED_BOOKINGS, SEED_RESULTS, SEED_ENQUIRIES } from '@/demos/lab/data';
import { storageGet as read_, storageSet as write_ } from '@/shared/utils/storage';

const KEYS = {
  tests: 'lc.tests',
  bookings: 'lc.bookings',
  results: 'lc.results',
  enquiries: 'lc.enquiries',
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
  if (!read_(KEYS.tests)) {
    write_(KEYS.tests, TESTS);
    write_(KEYS.bookings, SEED_BOOKINGS);
    write_(KEYS.results, SEED_RESULTS);
    write_(KEYS.enquiries, SEED_ENQUIRIES);
  }
}
ensureSeeded();

function genRef(prefix: string) {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}`;
}

export function useStore() {
  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const tests = read(KEYS.tests, TESTS);
  const bookings = read(KEYS.bookings, SEED_BOOKINGS);
  const results = read(KEYS.results, SEED_RESULTS);
  const enquiries = read(KEYS.enquiries, SEED_ENQUIRIES);

  const getTest = useCallback((slug: string) => tests.find((t) => t.slug === slug), [tests]);

  const createBooking = useCallback((input: Omit<Booking, 'id' | 'reference' | 'status' | 'createdAt'>) => {
    const booking: Booking = { ...input, id: `bk-${Date.now()}`, reference: genRef('LC'), status: 'scheduled', createdAt: new Date().toISOString() };
    write(KEYS.bookings, [booking, ...bookings]);
    return booking;
  }, [bookings]);

  const updateBookingStatus = useCallback((id: string, status: BookingStatus) => {
    write(KEYS.bookings, bookings.map((b) => (b.id === id ? { ...b, status } : b)));
  }, [bookings]);

  const submitEnquiry = useCallback((input: Omit<Enquiry, 'id' | 'reference' | 'status' | 'createdAt'>) => {
    const enquiry: Enquiry = { ...input, id: `enq-${Date.now()}`, reference: genRef('LC-ENQ'), status: 'new', createdAt: new Date().toISOString() };
    write(KEYS.enquiries, [enquiry, ...enquiries]);
    return enquiry;
  }, [enquiries]);

  const updateEnquiryStatus = useCallback((id: string, status: EnquiryStatus) => {
    write(KEYS.enquiries, enquiries.map((e) => (e.id === id ? { ...e, status } : e)));
  }, [enquiries]);

  const resetDemo = useCallback(() => {
    write(KEYS.tests, TESTS);
    write(KEYS.bookings, SEED_BOOKINGS);
    write(KEYS.results, SEED_RESULTS);
    write(KEYS.enquiries, SEED_ENQUIRIES);
  }, []);

  return { tests, getTest, bookings, createBooking, updateBookingStatus, results, enquiries, submitEnquiry, updateEnquiryStatus, resetDemo };
}

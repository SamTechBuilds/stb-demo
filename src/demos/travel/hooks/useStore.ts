import { useCallback, useSyncExternalStore } from 'react';
import type { Booking, BookingStatus } from '@/demos/travel/types';
import { TRIPS, SEED_BOOKINGS } from '@/demos/travel/data';
import { storageGet as read_, storageSet as write_ } from '@/shared/utils/storage';

const KEYS = { trips: 'tm.trips', bookings: 'tm.bookings' } as const;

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
  if (!read_(KEYS.trips)) {
    write_(KEYS.trips, TRIPS);
    write_(KEYS.bookings, SEED_BOOKINGS);
  }
}
ensureSeeded();

function genRef(prefix: string) {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}`;
}

export function useStore() {
  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const trips = read(KEYS.trips, TRIPS);
  const bookings = read(KEYS.bookings, SEED_BOOKINGS);

  const getTrip = useCallback((slug: string) => trips.find((t) => t.slug === slug), [trips]);

  const createBooking = useCallback((input: {
    tripId: string; travelers: number; preferredMonth: string;
    travelerName: string; travelerEmail: string; travelerPhone: string; notes: string;
  }) => {
    const trip = trips.find((t) => t.id === input.tripId);
    if (!trip) throw new Error('Invalid trip');
    const booking: Booking = {
      id: `bk-${Date.now()}`,
      reference: genRef('TM'),
      tripName: trip.name,
      total: trip.pricePerPerson * input.travelers,
      status: 'inquiry',
      createdAt: new Date().toISOString(),
      ...input,
    };
    write(KEYS.bookings, [booking, ...bookings]);
    return booking;
  }, [trips, bookings]);

  const updateBookingStatus = useCallback((id: string, status: BookingStatus) => {
    write(KEYS.bookings, bookings.map((b) => (b.id === id ? { ...b, status } : b)));
  }, [bookings]);

  const resetDemo = useCallback(() => {
    write(KEYS.trips, TRIPS);
    write(KEYS.bookings, SEED_BOOKINGS);
  }, []);

  return { trips, getTrip, bookings, createBooking, updateBookingStatus, resetDemo };
}

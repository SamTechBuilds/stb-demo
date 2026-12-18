import { useCallback, useSyncExternalStore } from 'react';
import type { Booking, BookingStatus, Enquiry } from '@/demos/hospitality/types';
import { HOTELS, SEED_BOOKINGS, SEED_ENQUIRIES } from '@/demos/hospitality/data';
import { storageGet as read_, storageSet as write_ } from '@/shared/utils/storage';

const KEYS = {
  hotels: 'sty.hotels',
  bookings: 'sty.bookings',
  enquiries: 'sty.enquiries',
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
  if (!read_(KEYS.hotels)) {
    write_(KEYS.hotels, HOTELS);
    write_(KEYS.bookings, SEED_BOOKINGS);
    write_(KEYS.enquiries, SEED_ENQUIRIES);
  }
}
ensureSeeded();

function genRef(prefix: string) {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}`;
}

function nightsBetween(checkIn: string, checkOut: string) {
  const a = new Date(checkIn).getTime();
  const b = new Date(checkOut).getTime();
  return Math.max(1, Math.round((b - a) / 86400000));
}

export function useStore() {
  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const hotels = read(KEYS.hotels, HOTELS);
  const bookings = read(KEYS.bookings, SEED_BOOKINGS);
  const enquiries = read(KEYS.enquiries, SEED_ENQUIRIES);

  const getHotel = useCallback((slug: string) => hotels.find((h) => h.slug === slug), [hotels]);

  const createBooking = useCallback((input: {
    hotelId: string; roomId: string; checkIn: string; checkOut: string; guests: number;
    guestName: string; guestEmail: string; guestPhone: string;
  }) => {
    const hotel = hotels.find((h) => h.id === input.hotelId);
    const roomType = hotel?.rooms.find((r) => r.id === input.roomId);
    if (!hotel || !roomType) throw new Error('Invalid hotel or room');
    const nights = nightsBetween(input.checkIn, input.checkOut);
    const total = nights * roomType.pricePerNight;
    const booking: Booking = {
      id: `bk-${Date.now()}`,
      reference: genRef('STY'),
      hotelId: hotel.id,
      hotelName: hotel.name,
      roomId: roomType.id,
      roomName: roomType.name,
      checkIn: input.checkIn,
      checkOut: input.checkOut,
      guests: input.guests,
      nights,
      total,
      guestName: input.guestName,
      guestEmail: input.guestEmail,
      guestPhone: input.guestPhone,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    write(KEYS.bookings, [booking, ...bookings]);
    return booking;
  }, [hotels, bookings]);

  const updateBookingStatus = useCallback((id: string, status: BookingStatus) => {
    write(KEYS.bookings, bookings.map((b) => (b.id === id ? { ...b, status } : b)));
  }, [bookings]);

  const submitEnquiry = useCallback((input: { name: string; email: string; message: string }) => {
    const enquiry: Enquiry = { id: `en-${Date.now()}`, ...input, status: 'new', createdAt: new Date().toISOString() };
    write(KEYS.enquiries, [enquiry, ...enquiries]);
    return enquiry;
  }, [enquiries]);

  const updateEnquiryStatus = useCallback((id: string, status: Enquiry['status']) => {
    write(KEYS.enquiries, enquiries.map((e) => (e.id === id ? { ...e, status } : e)));
  }, [enquiries]);

  const resetDemo = useCallback(() => {
    write(KEYS.hotels, HOTELS);
    write(KEYS.bookings, SEED_BOOKINGS);
    write(KEYS.enquiries, SEED_ENQUIRIES);
  }, []);

  return { hotels, getHotel, bookings, createBooking, updateBookingStatus, enquiries, submitEnquiry, updateEnquiryStatus, resetDemo };
}

import { useCallback, useSyncExternalStore } from 'react';
import type {
  Vehicle, TestDriveBooking, DealershipEnquiry, Customer,
  BookingStatus, EnquiryStatus, VehicleStatus,
} from '../types';
import { VEHICLES, SEED_CUSTOMERS, SEED_BOOKINGS, SEED_ENQUIRIES } from '../data';
import { storageGet, storageSet } from '@/shared/utils/storage';
import { generateId } from '@/shared/utils/format';

const KEYS = {
  vehicles: 'md.vehicles',
  customers: 'md.customers',
  bookings: 'md.bookings',
  enquiries: 'md.enquiries',
  compare: 'md.compare',
} as const;

type Listener = () => void;
const listeners = new Set<Listener>();
function subscribe(cb: Listener) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
function emit() {
  listeners.forEach((l) => l());
}
let revision = 0;
function getSnapshot() {
  return revision;
}

function read<T>(key: string, fallback: T): T {
  return storageGet<T>(key) ?? fallback;
}
function write<T>(key: string, value: T) {
  storageSet(key, value);
  revision++;
  emit();
}

function ensureSeeded() {
  if (!storageGet(KEYS.vehicles)) {
    storageSet(KEYS.vehicles, VEHICLES);
    storageSet(KEYS.customers, SEED_CUSTOMERS);
    storageSet(KEYS.bookings, SEED_BOOKINGS);
    storageSet(KEYS.enquiries, SEED_ENQUIRIES);
    storageSet(KEYS.compare, [] as string[]);
  }
}
ensureSeeded();

export function useStore() {
  useSyncExternalStore(subscribe, getSnapshot);

  // ── Vehicles ──
  const vehicles: Vehicle[] = read(KEYS.vehicles, VEHICLES);

  const getVehicle = useCallback(
    (idOrSlug: string) => vehicles.find((v) => v.id === idOrSlug || v.slug === idOrSlug),
    [vehicles],
  );

  const addVehicle = useCallback((vehicle: Omit<Vehicle, 'id' | 'createdAt'>) => {
    const list = read<Vehicle[]>(KEYS.vehicles, []);
    const newVehicle: Vehicle = { ...vehicle, id: `v-${generateId()}`, createdAt: new Date().toISOString() };
    write(KEYS.vehicles, [...list, newVehicle]);
    return newVehicle;
  }, []);

  const updateVehicle = useCallback((id: string, patch: Partial<Vehicle>) => {
    const list = read<Vehicle[]>(KEYS.vehicles, []);
    write(KEYS.vehicles, list.map((v) => (v.id === id ? { ...v, ...patch } : v)));
  }, []);

  const updateVehicleStatus = useCallback((id: string, status: VehicleStatus) => {
    const list = read<Vehicle[]>(KEYS.vehicles, []);
    write(KEYS.vehicles, list.map((v) => (v.id === id ? { ...v, status } : v)));
  }, []);

  const deleteVehicle = useCallback((id: string) => {
    const list = read<Vehicle[]>(KEYS.vehicles, []);
    write(KEYS.vehicles, list.filter((v) => v.id !== id));
  }, []);

  // ── Compare list ──
  const compareIds: string[] = read(KEYS.compare, []);

  const toggleCompare = useCallback((id: string) => {
    const list = read<string[]>(KEYS.compare, []);
    if (list.includes(id)) {
      write(KEYS.compare, list.filter((v) => v !== id));
    } else if (list.length < 3) {
      write(KEYS.compare, [...list, id]);
    }
  }, []);

  const clearCompare = useCallback(() => write(KEYS.compare, []), []);

  // ── Test-drive bookings ──
  const bookings: TestDriveBooking[] = read(KEYS.bookings, []);

  const createBooking = useCallback(
    (input: Omit<TestDriveBooking, 'id' | 'reference' | 'status' | 'createdAt'>) => {
      const booking: TestDriveBooking = {
        ...input,
        id: `bk-${generateId()}`,
        reference: `TD-${Date.now().toString(36).toUpperCase()}`,
        status: 'requested',
        createdAt: new Date().toISOString(),
      };
      const list = read<TestDriveBooking[]>(KEYS.bookings, []);
      write(KEYS.bookings, [booking, ...list]);
      return booking;
    },
    [],
  );

  const updateBookingStatus = useCallback((id: string, status: BookingStatus) => {
    const list = read<TestDriveBooking[]>(KEYS.bookings, []);
    write(KEYS.bookings, list.map((b) => (b.id === id ? { ...b, status } : b)));
  }, []);

  // ── Dealership enquiries ──
  const enquiries: DealershipEnquiry[] = read(KEYS.enquiries, []);

  const submitEnquiry = useCallback(
    (input: Omit<DealershipEnquiry, 'id' | 'reference' | 'status' | 'createdAt'>) => {
      const enquiry: DealershipEnquiry = {
        ...input,
        id: `enq-${generateId()}`,
        reference: `ENQ-${Date.now().toString(36).toUpperCase()}`,
        status: 'new',
        createdAt: new Date().toISOString(),
      };
      const list = read<DealershipEnquiry[]>(KEYS.enquiries, []);
      write(KEYS.enquiries, [enquiry, ...list]);
      return enquiry;
    },
    [],
  );

  const updateEnquiryStatus = useCallback((id: string, status: EnquiryStatus) => {
    const list = read<DealershipEnquiry[]>(KEYS.enquiries, []);
    write(KEYS.enquiries, list.map((e) => (e.id === id ? { ...e, status } : e)));
  }, []);

  // ── Customers ──
  const customers: Customer[] = read(KEYS.customers, []);

  // ── Reset ──
  const resetDemo = useCallback(() => {
    storageSet(KEYS.vehicles, VEHICLES);
    storageSet(KEYS.customers, SEED_CUSTOMERS);
    storageSet(KEYS.bookings, SEED_BOOKINGS);
    storageSet(KEYS.enquiries, SEED_ENQUIRIES);
    storageSet(KEYS.compare, []);
    revision++;
    emit();
  }, []);

  return {
    vehicles, getVehicle, addVehicle, updateVehicle, updateVehicleStatus, deleteVehicle,
    compareIds, toggleCompare, clearCompare,
    bookings, createBooking, updateBookingStatus,
    enquiries, submitEnquiry, updateEnquiryStatus,
    customers,
    resetDemo,
  } as const;
}

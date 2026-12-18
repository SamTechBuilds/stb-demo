import { useCallback, useSyncExternalStore } from 'react';
import type { Appointment, AppointmentStatus, Enquiry, EnquiryStatus } from '@/demos/clinic/types';
import { DOCTORS, SEED_APPOINTMENTS, SEED_ENQUIRIES } from '@/demos/clinic/data';
import { storageGet as read_, storageSet as write_ } from '@/shared/utils/storage';

const KEYS = {
  doctors: 'cf.doctors',
  appointments: 'cf.appointments',
  enquiries: 'cf.enquiries',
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
  if (!read_(KEYS.doctors)) {
    write_(KEYS.doctors, DOCTORS);
    write_(KEYS.appointments, SEED_APPOINTMENTS);
    write_(KEYS.enquiries, SEED_ENQUIRIES);
  }
}
ensureSeeded();

function genRef(prefix: string) {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}`;
}

export function useStore() {
  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const doctors = read(KEYS.doctors, DOCTORS);
  const appointments = read(KEYS.appointments, SEED_APPOINTMENTS);
  const enquiries = read(KEYS.enquiries, SEED_ENQUIRIES);

  const getDoctor = useCallback((slug: string) => doctors.find((d) => d.slug === slug), [doctors]);

  const bookAppointment = useCallback((input: Omit<Appointment, 'id' | 'reference' | 'status' | 'createdAt'>) => {
    const appointment: Appointment = {
      ...input,
      id: `apt-${Date.now()}`,
      reference: genRef('CF'),
      status: 'requested',
      createdAt: new Date().toISOString(),
    };
    write(KEYS.appointments, [appointment, ...appointments]);
    return appointment;
  }, [appointments]);

  const updateAppointmentStatus = useCallback((id: string, status: AppointmentStatus) => {
    write(KEYS.appointments, appointments.map((a) => (a.id === id ? { ...a, status } : a)));
  }, [appointments]);

  const submitEnquiry = useCallback((input: Omit<Enquiry, 'id' | 'reference' | 'status' | 'createdAt'>) => {
    const enquiry: Enquiry = { ...input, id: `enq-${Date.now()}`, reference: genRef('CF-ENQ'), status: 'new', createdAt: new Date().toISOString() };
    write(KEYS.enquiries, [enquiry, ...enquiries]);
    return enquiry;
  }, [enquiries]);

  const updateEnquiryStatus = useCallback((id: string, status: EnquiryStatus) => {
    write(KEYS.enquiries, enquiries.map((e) => (e.id === id ? { ...e, status } : e)));
  }, [enquiries]);

  const resetDemo = useCallback(() => {
    write(KEYS.doctors, DOCTORS);
    write(KEYS.appointments, SEED_APPOINTMENTS);
    write(KEYS.enquiries, SEED_ENQUIRIES);
  }, []);

  return { doctors, getDoctor, appointments, bookAppointment, updateAppointmentStatus, enquiries, submitEnquiry, updateEnquiryStatus, resetDemo };
}

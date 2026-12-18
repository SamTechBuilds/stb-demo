import { useCallback, useSyncExternalStore } from 'react';
import type { Enrollment, Enquiry, EnquiryStatus } from '@/demos/training/types';
import { CLASSES, SEED_ENROLLMENTS, SEED_ENQUIRIES } from '@/demos/training/data';
import { storageGet as read_, storageSet as write_ } from '@/shared/utils/storage';

const KEYS = {
  classes: 'sb.classes',
  enrollments: 'sb.enrollments',
  enquiries: 'sb.enquiries',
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
  if (!read_(KEYS.classes)) {
    write_(KEYS.classes, CLASSES);
    write_(KEYS.enrollments, SEED_ENROLLMENTS);
    write_(KEYS.enquiries, SEED_ENQUIRIES);
  }
}
ensureSeeded();

function genRef(prefix: string) {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}`;
}

export function useStore() {
  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const classes = read(KEYS.classes, CLASSES);
  const enrollments = read(KEYS.enrollments, SEED_ENROLLMENTS);
  const enquiries = read(KEYS.enquiries, SEED_ENQUIRIES);

  const getClass = useCallback((slug: string) => classes.find((c) => c.slug === slug), [classes]);

  const enroll = useCallback((input: { classId: string; classTitle: string; studentName: string; studentEmail: string }) => {
    const enrollment: Enrollment = { ...input, id: `en-${Date.now()}`, reference: genRef('SB'), status: 'active', progress: 0, enrolledAt: new Date().toISOString() };
    write(KEYS.enrollments, [enrollment, ...enrollments]);
    return enrollment;
  }, [enrollments]);

  const submitEnquiry = useCallback((input: Omit<Enquiry, 'id' | 'reference' | 'status' | 'createdAt'>) => {
    const enquiry: Enquiry = { ...input, id: `enq-${Date.now()}`, reference: genRef('SB-ENQ'), status: 'new', createdAt: new Date().toISOString() };
    write(KEYS.enquiries, [enquiry, ...enquiries]);
    return enquiry;
  }, [enquiries]);

  const updateEnquiryStatus = useCallback((id: string, status: EnquiryStatus) => {
    write(KEYS.enquiries, enquiries.map((e) => (e.id === id ? { ...e, status } : e)));
  }, [enquiries]);

  const resetDemo = useCallback(() => {
    write(KEYS.classes, CLASSES);
    write(KEYS.enrollments, SEED_ENROLLMENTS);
    write(KEYS.enquiries, SEED_ENQUIRIES);
  }, []);

  return { classes, getClass, enrollments, enroll, enquiries, submitEnquiry, updateEnquiryStatus, resetDemo };
}

import { useCallback, useSyncExternalStore } from 'react';
import type { Enrollment, EnrollmentStatus, Submission, Enquiry, EnquiryStatus } from '@/demos/education/types';
import { COURSES, SEED_ENROLLMENTS, SEED_SUBMISSIONS, SEED_ENQUIRIES } from '@/demos/education/data';
import { storageGet as read_, storageSet as write_ } from '@/shared/utils/storage';

const KEYS = {
  courses: 'em.courses',
  enrollments: 'em.enrollments',
  submissions: 'em.submissions',
  enquiries: 'em.enquiries',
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
  if (!read_(KEYS.courses)) {
    write_(KEYS.courses, COURSES);
    write_(KEYS.enrollments, SEED_ENROLLMENTS);
    write_(KEYS.submissions, SEED_SUBMISSIONS);
    write_(KEYS.enquiries, SEED_ENQUIRIES);
  }
}
ensureSeeded();

function genRef(prefix: string) {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}`;
}

export function useStore() {
  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const courses = read(KEYS.courses, COURSES);
  const enrollments = read(KEYS.enrollments, SEED_ENROLLMENTS);
  const submissions = read(KEYS.submissions, SEED_SUBMISSIONS);
  const enquiries = read(KEYS.enquiries, SEED_ENQUIRIES);

  const getCourse = useCallback((slug: string) => courses.find((c) => c.slug === slug), [courses]);

  const enroll = useCallback((input: { courseId: string; courseTitle: string; studentName: string; studentEmail: string }) => {
    const enrollment: Enrollment = { ...input, id: `en-${Date.now()}`, reference: genRef('EM'), status: 'active', progress: 0, enrolledAt: new Date().toISOString() };
    write(KEYS.enrollments, [enrollment, ...enrollments]);
    return enrollment;
  }, [enrollments]);

  const updateEnrollmentStatus = useCallback((id: string, status: EnrollmentStatus) => {
    write(KEYS.enrollments, enrollments.map((e) => (e.id === id ? { ...e, status } : e)));
  }, [enrollments]);

  const submitAssignment = useCallback((input: Omit<Submission, 'id' | 'reference' | 'status' | 'submittedAt'>) => {
    const submission: Submission = { ...input, id: `sub-${Date.now()}`, reference: genRef('EM-SUB'), status: 'submitted', submittedAt: new Date().toISOString() };
    write(KEYS.submissions, [submission, ...submissions]);
    return submission;
  }, [submissions]);

  const gradeSubmission = useCallback((id: string, grade: string) => {
    write(KEYS.submissions, submissions.map((s) => (s.id === id ? { ...s, status: 'graded' as const, grade } : s)));
  }, [submissions]);

  const submitEnquiry = useCallback((input: Omit<Enquiry, 'id' | 'reference' | 'status' | 'createdAt'>) => {
    const enquiry: Enquiry = { ...input, id: `enq-${Date.now()}`, reference: genRef('EM-ENQ'), status: 'new', createdAt: new Date().toISOString() };
    write(KEYS.enquiries, [enquiry, ...enquiries]);
    return enquiry;
  }, [enquiries]);

  const updateEnquiryStatus = useCallback((id: string, status: EnquiryStatus) => {
    write(KEYS.enquiries, enquiries.map((e) => (e.id === id ? { ...e, status } : e)));
  }, [enquiries]);

  const resetDemo = useCallback(() => {
    write(KEYS.courses, COURSES);
    write(KEYS.enrollments, SEED_ENROLLMENTS);
    write(KEYS.submissions, SEED_SUBMISSIONS);
    write(KEYS.enquiries, SEED_ENQUIRIES);
  }, []);

  return { courses, getCourse, enrollments, enroll, updateEnrollmentStatus, submissions, submitAssignment, gradeSubmission, enquiries, submitEnquiry, updateEnquiryStatus, resetDemo };
}

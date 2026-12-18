import type { Enrollment, Submission, Enquiry } from '@/demos/education/types';

const now = Date.now();
const days = (n: number) => new Date(now - n * 86400000).toISOString();

export const SEED_ENROLLMENTS: Enrollment[] = [
  { id: 'en-1', reference: 'EM-A1B2C3', courseId: 'crs-03', courseTitle: 'Python Programming Basics', studentName: 'Monica Hale (Demo Student)', studentEmail: 'monica.hale@example.com', status: 'active', progress: 62, enrolledAt: days(20) },
  { id: 'en-2', reference: 'EM-D4E5F6', courseId: 'crs-01', courseTitle: 'Algebra Foundations', studentName: 'Tom Alvarez (Demo Student)', studentEmail: 'tom.alvarez@example.com', status: 'active', progress: 35, enrolledAt: days(12) },
  { id: 'en-3', reference: 'EM-G7H8I9', courseId: 'crs-06', courseTitle: 'Digital Illustration', studentName: 'Grace Lindqvist (Demo Student)', studentEmail: 'grace.l@example.com', status: 'completed', progress: 100, enrolledAt: days(60) },
];

export const SEED_SUBMISSIONS: Submission[] = [
  { id: 'sub-1', reference: 'EM-SUB001', courseId: 'crs-03', courseTitle: 'Python Programming Basics', studentName: 'Monica Hale (Demo Student)', studentEmail: 'monica.hale@example.com', assignmentTitle: 'Mini Project: Number Guessing Game', notes: 'Submitted game.py with bonus difficulty levels.', status: 'graded', grade: 'A-', submittedAt: days(5) },
  { id: 'sub-2', reference: 'EM-SUB002', courseId: 'crs-01', courseTitle: 'Algebra Foundations', studentName: 'Tom Alvarez (Demo Student)', studentEmail: 'tom.alvarez@example.com', assignmentTitle: 'Practice Set 1', notes: 'Completed all 20 problems.', status: 'submitted', submittedAt: days(1) },
];

export const SEED_ENQUIRIES: Enquiry[] = [
  { id: 'enq-1', reference: 'EM-ENQ001', name: 'Priya Subramaniam (Demo)', email: 'priya.s@example.com', message: 'Is there a scholarship option for the Calculus I course?', status: 'new', createdAt: days(2) },
];

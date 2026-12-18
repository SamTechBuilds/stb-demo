export interface Module {
  title: string;
  lessons: string[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subject: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  instructor: string;
  description: string;
  duration: string;
  modules: Module[];
  image: string;
  enrolledCount: number;
  rating: number;
}

export type EnrollmentStatus = 'active' | 'completed' | 'withdrawn';

export interface Enrollment {
  id: string;
  reference: string;
  courseId: string;
  courseTitle: string;
  studentName: string;
  studentEmail: string;
  status: EnrollmentStatus;
  progress: number;
  enrolledAt: string;
}

export interface Submission {
  id: string;
  reference: string;
  courseId: string;
  courseTitle: string;
  studentName: string;
  studentEmail: string;
  assignmentTitle: string;
  notes: string;
  status: 'submitted' | 'graded' | 'returned';
  grade?: string;
  submittedAt: string;
}

export type EnquiryStatus = 'new' | 'in-progress' | 'resolved';

export interface Enquiry {
  id: string;
  reference: string;
  name: string;
  email: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

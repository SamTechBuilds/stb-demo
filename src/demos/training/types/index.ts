export interface Instructor {
  id: string;
  name: string;
  title: string;
  bio: string;
  image: string;
}

export interface ClassLesson {
  title: string;
  duration: string;
}

export interface SkillClass {
  id: string;
  slug: string;
  title: string;
  category: string;
  instructorId: string;
  tagline: string;
  description: string;
  lessons: ClassLesson[];
  totalDuration: string;
  price: number;
  image: string;
  heroImage: string;
  rating: number;
  studentsCount: number;
}

export type EnrollmentStatus = 'active' | 'completed';

export interface Enrollment {
  id: string;
  reference: string;
  classId: string;
  classTitle: string;
  studentName: string;
  studentEmail: string;
  status: EnrollmentStatus;
  progress: number;
  enrolledAt: string;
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

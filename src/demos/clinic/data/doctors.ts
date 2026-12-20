import type { Department, Doctor } from '@/demos/clinic/types';

function img(hue: number, n: number, label: string) {
  return `https://placehold.co/480x480/hsl(${hue},40%,88%)/2d3b3a?text=${encodeURIComponent(label)}+${n}`;
}

const unsplash = (id: string, w = 480) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${w}&q=80`;

export const DEPARTMENTS: Department[] = [
  { id: 'cardiology', name: 'Cardiology', description: 'Heart health, diagnostics and ongoing cardiac care.', icon: 'HeartPulse' },
  { id: 'pediatrics', name: 'Pediatrics', description: 'Child health from infancy through adolescence.', icon: 'Baby' },
  { id: 'orthopedics', name: 'Orthopedics', description: 'Bone, joint and muscle care and rehabilitation.', icon: 'Bone' },
  { id: 'dermatology', name: 'Dermatology', description: 'Skin, hair and nail conditions and treatments.', icon: 'Sparkles' },
  { id: 'general-medicine', name: 'General Medicine', description: 'Everyday health concerns and preventive checkups.', icon: 'Stethoscope' },
  { id: 'ophthalmology', name: 'Ophthalmology', description: 'Eye examinations, vision care and treatment.', icon: 'Eye' },
];

export const DOCTORS: Doctor[] = [
  { id: 'dr-01', slug: 'anita-reyes', name: 'Dr. Anita Reyes', departmentId: 'cardiology', specialty: 'Interventional Cardiologist', qualifications: 'MD, DM Cardiology', experienceYears: 14, languages: ['English', 'Spanish'], bio: 'Dr. Reyes focuses on preventive cardiac care and minimally invasive procedures, with a calm, unhurried approach to every consultation.', image: img(200, 1, 'Dr+Reyes'), rating: 4.9, availableDays: ['Mon', 'Wed', 'Fri'], consultationFee: 150 },
  { id: 'dr-02', slug: 'michael-tran', name: 'Dr. Michael Tran', departmentId: 'pediatrics', specialty: 'Pediatrician', qualifications: 'MD, Fellowship in Pediatrics', experienceYears: 9, languages: ['English', 'Vietnamese'], bio: 'Dr. Tran specializes in early childhood development and works closely with families to make visits comfortable for young patients.', image: unsplash('1758691463333-c79215e8bc3b'), rating: 4.8, availableDays: ['Tue', 'Thu', 'Sat'], consultationFee: 110 },
  { id: 'dr-03', slug: 'sarah-okafor', name: 'Dr. Sarah Okafor', departmentId: 'orthopedics', specialty: 'Orthopedic Surgeon', qualifications: 'MBBS, MS Orthopedics', experienceYears: 17, languages: ['English'], bio: 'Dr. Okafor treats sports injuries and joint conditions, with a particular interest in non-surgical rehabilitation pathways.', image: img(25, 3, 'Dr+Okafor'), rating: 4.9, availableDays: ['Mon', 'Tue', 'Thu'], consultationFee: 160 },
  { id: 'dr-04', slug: 'james-whitfield', name: 'Dr. James Whitfield', departmentId: 'dermatology', specialty: 'Dermatologist', qualifications: 'MD Dermatology', experienceYears: 11, languages: ['English', 'French'], bio: 'Dr. Whitfield treats a wide range of skin conditions and offers guidance on long-term skin health.', image: img(10, 4, 'Dr+Whitfield'), rating: 4.7, availableDays: ['Wed', 'Thu', 'Fri'], consultationFee: 130 },
  { id: 'dr-05', slug: 'priya-nair', name: 'Dr. Priya Nair', departmentId: 'general-medicine', specialty: 'General Physician', qualifications: 'MBBS, MD Internal Medicine', experienceYears: 8, languages: ['English', 'Hindi', 'Tamil'], bio: 'Dr. Nair sees patients for everyday health concerns and annual checkups, with a focus on preventive care.', image: img(180, 5, 'Dr+Nair'), rating: 4.8, availableDays: ['Mon', 'Tue', 'Wed', 'Fri'], consultationFee: 90 },
  { id: 'dr-06', slug: 'robert-kim', name: 'Dr. Robert Kim', departmentId: 'ophthalmology', specialty: 'Ophthalmologist', qualifications: 'MD, Fellowship in Retina', experienceYears: 13, languages: ['English', 'Korean'], bio: 'Dr. Kim specializes in retinal conditions and routine vision care for patients of all ages.', image: img(210, 6, 'Dr+Kim'), rating: 4.9, availableDays: ['Tue', 'Wed', 'Sat'], consultationFee: 140 },
  { id: 'dr-07', slug: 'elena-castillo', name: 'Dr. Elena Castillo', departmentId: 'cardiology', specialty: 'Cardiac Electrophysiologist', qualifications: 'MD, DM Cardiology', experienceYears: 10, languages: ['English', 'Spanish', 'Portuguese'], bio: 'Dr. Castillo focuses on heart rhythm disorders and works with patients on long-term management plans.', image: img(195, 7, 'Dr+Castillo'), rating: 4.8, availableDays: ['Mon', 'Thu'], consultationFee: 155 },
  { id: 'dr-08', slug: 'daniel-osei', name: 'Dr. Daniel Osei', departmentId: 'orthopedics', specialty: 'Sports Medicine Specialist', qualifications: 'MBBS, MS Orthopedics, Sports Medicine', experienceYears: 7, languages: ['English'], bio: 'Dr. Osei works with athletes and active patients on injury recovery and performance-safe rehabilitation.', image: img(28, 8, 'Dr+Osei'), rating: 4.7, availableDays: ['Wed', 'Fri', 'Sat'], consultationFee: 145 },
];

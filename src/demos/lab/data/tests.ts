import type { LabTest, LabLocation } from '@/demos/lab/types';

export const CATEGORIES = ['Blood Health', 'Metabolic', 'Hormone', 'Vitamin & Nutrition', 'Infectious Disease', 'Allergy'];

export const TESTS: LabTest[] = [
  { id: 'lt-01', slug: 'complete-blood-count', name: 'Complete Blood Count (CBC)', category: 'Blood Health', description: 'Measures red cells, white cells and platelets to screen for anemia, infection and other disorders.', turnaround: '24 hours', fastingRequired: false, price: 45, sampleType: 'Venous blood', parameters: ['WBC', 'RBC', 'Hemoglobin', 'Hematocrit', 'Platelets'] },
  { id: 'lt-02', slug: 'lipid-panel', name: 'Lipid Panel', category: 'Metabolic', description: 'Checks cholesterol and triglyceride levels to assess cardiovascular risk.', turnaround: '24 hours', fastingRequired: true, price: 55, sampleType: 'Venous blood', parameters: ['Total Cholesterol', 'LDL', 'HDL', 'Triglycerides'] },
  { id: 'lt-03', slug: 'thyroid-panel', name: 'Thyroid Function Panel', category: 'Hormone', description: 'Evaluates thyroid gland function through TSH, T3 and T4 levels.', turnaround: '48 hours', fastingRequired: false, price: 75, sampleType: 'Venous blood', parameters: ['TSH', 'Free T3', 'Free T4'] },
  { id: 'lt-04', slug: 'vitamin-d-25-oh', name: 'Vitamin D, 25-Hydroxy', category: 'Vitamin & Nutrition', description: 'Measures vitamin D levels to assess bone health and immune function.', turnaround: '48 hours', fastingRequired: false, price: 60, sampleType: 'Venous blood', parameters: ['25-OH Vitamin D'] },
  { id: 'lt-05', slug: 'basic-metabolic-panel', name: 'Basic Metabolic Panel', category: 'Metabolic', description: 'Measures glucose, electrolytes and kidney function markers.', turnaround: '24 hours', fastingRequired: true, price: 50, sampleType: 'Venous blood', parameters: ['Glucose', 'Sodium', 'Potassium', 'Creatinine', 'BUN'] },
  { id: 'lt-06', slug: 'hba1c', name: 'Hemoglobin A1c', category: 'Metabolic', description: 'Measures average blood glucose over the past 2-3 months, used to screen for diabetes.', turnaround: '24 hours', fastingRequired: false, price: 40, sampleType: 'Venous blood', parameters: ['HbA1c'] },
  { id: 'lt-07', slug: 'allergy-panel-basic', name: 'Basic Allergy Panel', category: 'Allergy', description: 'Screens for common environmental and food allergies.', turnaround: '72 hours', fastingRequired: false, price: 120, sampleType: 'Venous blood', parameters: ['IgE Total', 'Pollen', 'Dust Mite', 'Peanut'] },
  { id: 'lt-08', slug: 'std-panel-basic', name: 'Basic STI Screening Panel', category: 'Infectious Disease', description: 'Screens for common sexually transmitted infections.', turnaround: '48 hours', fastingRequired: false, price: 95, sampleType: 'Venous blood + urine', parameters: ['HIV Ag/Ab', 'Syphilis (RPR)', 'Chlamydia', 'Gonorrhea'] },
  { id: 'lt-09', slug: 'iron-studies', name: 'Iron Studies', category: 'Blood Health', description: 'Assesses iron levels, storage and binding capacity to evaluate anemia.', turnaround: '48 hours', fastingRequired: true, price: 65, sampleType: 'Venous blood', parameters: ['Serum Iron', 'Ferritin', 'TIBC', 'Transferrin Saturation'] },
  { id: 'lt-10', slug: 'liver-function-panel', name: 'Liver Function Panel', category: 'Metabolic', description: 'Evaluates liver enzymes and proteins to assess liver health.', turnaround: '24 hours', fastingRequired: false, price: 58, sampleType: 'Venous blood', parameters: ['ALT', 'AST', 'ALP', 'Bilirubin', 'Albumin'] },
  { id: 'lt-11', slug: 'cortisol-am', name: 'Cortisol (AM)', category: 'Hormone', description: 'Measures morning cortisol levels to assess adrenal gland function.', turnaround: '48 hours', fastingRequired: false, price: 70, sampleType: 'Venous blood', parameters: ['Cortisol'] },
  { id: 'lt-12', slug: 'vitamin-b12-folate', name: 'Vitamin B12 & Folate', category: 'Vitamin & Nutrition', description: 'Measures B12 and folate levels, important for nerve function and red blood cell production.', turnaround: '48 hours', fastingRequired: false, price: 62, sampleType: 'Venous blood', parameters: ['Vitamin B12', 'Folate'] },
];

export const LOCATIONS: LabLocation[] = [
  { id: 'loc-1', name: 'LabConnect Downtown Center', address: '210 Market Street', city: 'Springfield', hours: 'Mon–Sat, 7 AM – 6 PM' },
  { id: 'loc-2', name: 'LabConnect Northside Collection Point', address: '48 Birchwood Ave', city: 'Springfield', hours: 'Mon–Fri, 7 AM – 4 PM' },
  { id: 'loc-3', name: 'LabConnect Riverside Lab', address: '1150 Riverside Drive', city: 'Millbrook', hours: 'Mon–Sat, 6:30 AM – 5 PM' },
];

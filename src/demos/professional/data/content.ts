import type { Service, CaseStudy, Expert } from '@/demos/professional/types';

const u = (id: string, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const SERVICES: Service[] = [
  {
    id: 'sv-01', slug: 'strategy-transformation', name: 'Strategy & Transformation',
    summary: 'Corporate strategy, operating-model redesign, and large-scale transformation programs.',
    description: 'We help executive teams set direction under uncertainty — from portfolio strategy to the operating-model and organizational redesign needed to deliver it. Our teams pair senior advisors with analysts who build the models leadership decisions rest on.',
    deliverables: ['Corporate & growth strategy', 'Operating model design', 'Post-merger integration', 'Transformation program management'],
  },
  {
    id: 'sv-02', slug: 'technology-consulting', name: 'Technology Consulting',
    summary: 'Enterprise architecture, cloud migration, and digital platform modernization.',
    description: 'From legacy modernization to cloud-native platform builds, we design and deliver technology change that survives contact with a real IT estate — architecture, delivery, and the governance to keep it on track.',
    deliverables: ['Enterprise architecture', 'Cloud migration & modernization', 'Platform engineering', 'IT due diligence'],
  },
  {
    id: 'sv-03', slug: 'risk-regulatory', name: 'Risk & Regulatory',
    summary: 'Risk management frameworks, regulatory compliance, and controls assurance.',
    description: 'We build the risk and controls frameworks that let regulated businesses move fast without losing oversight — spanning financial risk, operational resilience, and regulatory change management.',
    deliverables: ['Enterprise risk frameworks', 'Regulatory change management', 'Controls assurance & audit readiness', 'Financial crime & compliance'],
  },
  {
    id: 'sv-04', slug: 'people-organization', name: 'People & Organization',
    summary: 'Workforce strategy, leadership development, and organizational design.',
    description: 'Transformation succeeds or fails on people. We design the workforce strategies, incentive structures, and leadership capability programs that make change stick after the consultants leave.',
    deliverables: ['Organizational design', 'Workforce & talent strategy', 'Leadership development', 'Change management'],
  },
  {
    id: 'sv-05', slug: 'data-analytics', name: 'Data & Analytics',
    summary: 'Data strategy, advanced analytics, and AI-enabled decision systems.',
    description: 'We help clients turn fragmented data estates into a genuine decision advantage — from foundational data strategy through to production-grade analytics and AI systems embedded in daily operations.',
    deliverables: ['Data strategy & governance', 'Advanced analytics & forecasting', 'AI/ML solution delivery', 'Decision intelligence platforms'],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  { id: 'cs-01', title: 'Re-platforming a national logistics network', client: 'Regional Logistics Group', sector: 'Transportation & Logistics', summary: 'Consolidated 14 legacy routing systems onto a single cloud-native platform across 6 countries.', result: '22% reduction in route-planning cost within the first year.', image: u('1560264280-88b68371db39') },
  { id: 'cs-02', title: 'Enterprise risk framework for a mid-tier bank', client: 'Meridian Trust Bank', sector: 'Financial Services', summary: 'Rebuilt the enterprise risk and controls framework ahead of a regulatory examination.', result: 'Zero material findings in the subsequent regulatory review.', image: u('1631193816258-28b44b21e78b') },
  { id: 'cs-03', title: 'Workforce strategy for a hospital network', client: 'Crestline Health System', sector: 'Healthcare', summary: 'Redesigned clinical staffing models across 9 facilities to address chronic nurse shortages.', result: '18% improvement in staff retention over 18 months.', image: u('1579487785973-74d2ca7abdd5') },
  { id: 'cs-04', title: 'AI-enabled demand forecasting rollout', client: 'Harlow Consumer Goods', sector: 'Consumer Products', summary: 'Deployed a machine-learning demand forecasting system across 40 manufacturing SKUs.', result: '31% reduction in inventory write-offs in the first full cycle.', image: u('1497215842964-222b430dc094') },
  { id: 'cs-05', title: 'Post-merger integration for two insurers', client: 'Alden & Pryce Insurance', sector: 'Insurance', summary: 'Led the 18-month integration of two mid-market insurers into a single operating entity.', result: '$48M in run-rate synergies realized ahead of schedule.', image: u('1572521165329-b197f9ea3da6') },
  { id: 'cs-06', title: 'Cloud migration for a university system', client: 'Fairmont University System', sector: 'Public Sector & Education', summary: 'Migrated legacy student-records infrastructure to a secure cloud environment across 5 campuses.', result: '99.98% uptime achieved in the first academic year post-migration.', image: u('1496664444929-8c75efb9546f') },
];

export const EXPERTS: Expert[] = [
  { id: 'ex-01', name: 'Howard Brennan', title: 'Senior Partner, Strategy', practice: 'Strategy & Transformation', bio: '25 years advising boards on corporate strategy across industrials and consumer sectors.', image: u('1558478551-1a378f63328e', 480) },
  { id: 'ex-02', name: 'Lena Osei', title: 'Partner, Technology', practice: 'Technology Consulting', bio: 'Leads large-scale cloud transformation programs for financial services and healthcare clients.', image: u('1498409785966-ab341407de6e', 480) },
  { id: 'ex-03', name: 'Marcus Feld', title: 'Partner, Risk & Regulatory', practice: 'Risk & Regulatory', bio: 'Former regulator turned advisor, specializing in enterprise risk frameworks for banks and insurers.', image: u('1518455027359-f3f8164ba6bd', 480) },
  { id: 'ex-04', name: 'Priya Anand', title: 'Partner, People & Organization', practice: 'People & Organization', bio: 'Advises Fortune 500 leadership teams on workforce strategy and organizational design.', image: u('1631248988030-141c05a37dd2', 480) },
  { id: 'ex-05', name: 'Daniel Cho', title: 'Partner, Data & Analytics', practice: 'Data & Analytics', bio: 'Builds AI-enabled decision systems for consumer products and logistics clients worldwide.', image: u('1623177623442-979c1e42c255', 480) },
  { id: 'ex-06', name: 'Sofia Marchetti', title: 'Managing Director', practice: 'Firm Leadership', bio: 'Oversees the firm\'s global consulting practice spanning 40 countries and 12,000 consultants.', image: u('1704655295066-681e61ecca6b', 480) },
];

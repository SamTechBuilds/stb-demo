export type DemoStatus = 'ready' | 'needs-redesign' | 'in-development' | 'planned';

export type DesignDirection =
  | 'Swiss / Minimalist'
  | 'Editorial / Luxury'
  | 'Bento / Modular'
  | 'Industrial / Brutalist'
  | 'Immersive / Cinematic'
  | 'Commerce-first'
  | 'Human-centred'
  | 'Enterprise / Functional';

export const DESIGN_DIRECTIONS: { name: DesignDirection; bestFor: string }[] = [
  { name: 'Swiss / Minimalist', bestFor: 'Corporate, consulting, professional services' },
  { name: 'Editorial / Luxury', bestFor: 'Hotels, travel, architecture, premium brands' },
  { name: 'Bento / Modular', bestFor: 'SaaS, admin dashboards, technology' },
  { name: 'Industrial / Brutalist', bestFor: 'Manufacturing, engineering, construction' },
  { name: 'Immersive / Cinematic', bestFor: 'Automotive, real estate, luxury products' },
  { name: 'Commerce-first', bestFor: 'Retail, automobile parts, wholesale' },
  { name: 'Human-centred', bestFor: 'Healthcare, education, community services' },
  { name: 'Enterprise / Functional', bestFor: 'B2B portals, logistics, operations' },
];

export interface DemoEntry {
  id: string;
  name: string;
  route: string;
  industry: string;
  group: string;
  description: string;
  status: DemoStatus;
  statusLabel: string;
  accentColor: string;
  iconBg: string;
  tags: string[];
  direction: DesignDirection;
  supportingDirection?: DesignDirection;
  /** True for a demo that is its own standalone static site (not mounted
   * into this app's router) — rendered as a plain full-page link instead
   * of an in-app route. */
  external?: boolean;
}

export const INDUSTRY_GROUPS = [
  'Automotive & Mobility',
  'Manufacturing & Trade',
  'Retail & Commerce',
  'Healthcare',
  'Education',
  'Real Estate & Construction',
  'Food & Hospitality',
  'Professional & Operations',
  'Travel',
] as const;

export const STATUS_OPTIONS: { value: DemoStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All Statuses' },
  { value: 'ready', label: 'Ready for Preview' },
  { value: 'needs-redesign', label: 'Needs Redesign' },
  { value: 'in-development', label: 'In Development' },
  { value: 'planned', label: 'Planned' },
];

export const DEMOS: DemoEntry[] = [
  // ── Automotive & Mobility ──
  {
    id: 'autoparts-pro',
    name: 'AutoParts Pro',
    route: '/auto-parts',
    industry: 'Automotive Parts & Accessories',
    group: 'Automotive & Mobility',
    description: 'Full-featured automotive spare parts e-commerce platform with product catalogue, cart, checkout, order tracking and admin dashboard. INR pricing, 60+ products across 8 categories.',
    status: 'ready',
    statusLabel: 'Ready for Preview',
    accentColor: '#e06b20',
    iconBg: 'linear-gradient(135deg, #1a2847 0%, #e06b20 100%)',
    tags: ['E-commerce', 'Product Catalogue', 'Order Management', 'Admin Dashboard'],
    direction: 'Commerce-first',
    supportingDirection: 'Human-centred',
  },
  {
    id: 'motor-dealer',
    name: 'MotorDealer',
    route: '/motor-dealer',
    industry: 'Vehicle Sales & Dealership',
    group: 'Automotive & Mobility',
    description: 'Premium automotive dealership platform with vehicle showcase, inventory management, test drive booking, financing calculator and dealer CRM.',
    status: 'ready',
    statusLabel: 'Ready for Preview',
    accentColor: '#1a1a2e',
    iconBg: 'linear-gradient(135deg, #1a1a2e 0%, #c0392b 100%)',
    tags: ['Vehicle Showcase', 'Dealer CRM', 'Financing', 'Inventory'],
    direction: 'Immersive / Cinematic',
    supportingDirection: 'Commerce-first',
  },

  // ── Manufacturing & Trade ──
  {
    id: 'industry-connect',
    name: 'IndustryConnect',
    route: '/manufacturing',
    industry: 'Manufacturing & Industrial Supply',
    group: 'Manufacturing & Trade',
    description: 'B2B industrial manufacturing platform with technical product catalogue, RFQ workflow, capability showcase, customer management and operational reporting.',
    status: 'ready',
    statusLabel: 'Ready for Preview',
    accentColor: '#e8540c',
    iconBg: 'linear-gradient(135deg, #0c0c0c 0%, #e8540c 100%)',
    tags: ['B2B Platform', 'RFQ Workflow', 'Product Catalogue', 'Admin Dashboard'],
    direction: 'Industrial / Brutalist',
    supportingDirection: 'Enterprise / Functional',
  },
  {
    id: 'trade-link',
    name: 'TradeLink B2B',
    route: '/wholesale',
    industry: 'Wholesale & Distribution',
    group: 'Manufacturing & Trade',
    description: 'B2B wholesale and distribution management platform with bulk ordering, price-tier management, credit accounts, logistics tracking and distributor portal.',
    status: 'ready',
    statusLabel: 'Ready for Preview',
    accentColor: '#0f766e',
    iconBg: 'linear-gradient(135deg, #134e4a 0%, #0f766e 100%)',
    tags: ['Wholesale', 'Bulk Ordering', 'Distribution', 'Logistics'],
    direction: 'Enterprise / Functional',
    supportingDirection: 'Commerce-first',
  },

  // ── Retail & Commerce ──
  {
    id: 'retail-sphere',
    name: 'RetailSphere',
    route: '/retail',
    industry: 'Retail & Consumer Goods',
    group: 'Retail & Commerce',
    description: 'Modern retail e-commerce experience with personalised product discovery, wishlist, loyalty programme, promotions engine and retail analytics dashboard.',
    status: 'ready',
    statusLabel: 'Ready for Preview',
    accentColor: '#7c3aed',
    iconBg: 'linear-gradient(135deg, #4c1d95 0%, #7c3aed 100%)',
    tags: ['E-commerce', 'Loyalty Programme', 'Promotions', 'Analytics'],
    direction: 'Commerce-first',
    supportingDirection: 'Bento / Modular',
  },
  {
    id: 'boutique-hub',
    name: 'BoutiqueHub',
    route: '/boutique-hub/',
    industry: 'Fashion & Apparel',
    group: 'Retail & Commerce',
    description: 'Indian ethnic & western women\u2019s fashion storefront \u2014 kurtis, sarees and more, with cart, 3-step checkout (COD / UPI scan-and-pay), order history with invoices, wishlist, and a full admin dashboard with live orders, inventory and customer management.',
    status: 'ready',
    statusLabel: 'Ready for Preview',
    accentColor: '#9B2242',
    iconBg: 'linear-gradient(135deg, #2B2420 0%, #9B2242 100%)',
    tags: ['E-commerce', 'Order Management', 'Admin Dashboard', 'Invoicing'],
    direction: 'Editorial / Luxury',
    supportingDirection: 'Commerce-first',
    external: true,
  },

  // ── Healthcare ──
  {
    id: 'clinic-flow',
    name: 'ClinicFlow',
    route: '/clinic',
    industry: 'Medical Clinic & Practice',
    group: 'Healthcare',
    description: 'Patient-friendly clinic booking experience with department browsing, doctor profiles, appointment requests and a staff scheduling dashboard.',
    status: 'ready',
    statusLabel: 'Ready for Preview',
    accentColor: '#0891b2',
    iconBg: 'linear-gradient(135deg, #164e63 0%, #0891b2 100%)',
    tags: ['Appointments', 'Patient Records', 'Prescriptions', 'Billing'],
    direction: 'Human-centred',
    supportingDirection: 'Swiss / Minimalist',
  },
  {
    id: 'lab-connect',
    name: 'LabConnect',
    route: '/lab',
    industry: 'Diagnostic Laboratory',
    group: 'Healthcare',
    description: 'Lab test booking platform with a searchable test catalog, collection-center scheduling, fictional demo results and a staff operations dashboard.',
    status: 'ready',
    statusLabel: 'Ready for Preview',
    accentColor: '#059669',
    iconBg: 'linear-gradient(135deg, #064e3b 0%, #059669 100%)',
    tags: ['Lab Management', 'Sample Tracking', 'Results Portal', 'Analytics'],
    direction: 'Human-centred',
    supportingDirection: 'Enterprise / Functional',
  },

  // ── Education ──
  {
    id: 'edu-manage',
    name: 'EduManage',
    route: '/education',
    industry: 'Educational Institution',
    group: 'Education',
    description: 'Online course platform with a bento-style catalog, course enrollment, a student learning dashboard and a faculty portal for grading and admissions.',
    status: 'ready',
    statusLabel: 'Ready for Preview',
    accentColor: '#2563eb',
    iconBg: 'linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%)',
    tags: ['Student Management', 'Attendance', 'Grades', 'Parent Portal'],
    direction: 'Human-centred',
    supportingDirection: 'Bento / Modular',
  },
  {
    id: 'skill-bridge',
    name: 'SkillBridge',
    route: '/training',
    industry: 'Professional Training & Courses',
    group: 'Education',
    description: 'Cinematic, editorial-style masterclass platform with expert-led video classes, enrollment, progress tracking and an instructor portal.',
    status: 'ready',
    statusLabel: 'Ready for Preview',
    accentColor: '#d97706',
    iconBg: 'linear-gradient(135deg, #78350f 0%, #d97706 100%)',
    tags: ['Course Catalogue', 'Enrolment', 'Certifications', 'Analytics'],
    direction: 'Bento / Modular',
    supportingDirection: 'Human-centred',
  },

  // ── Real Estate & Construction ──
  {
    id: 'property-hub',
    name: 'PropertyHub',
    route: '/real-estate',
    industry: 'Real Estate & Property',
    group: 'Real Estate & Construction',
    description: 'Cinematic luxury property platform with full-bleed listings, saved favorites, viewing requests and an agent management dashboard.',
    status: 'ready',
    statusLabel: 'Ready for Preview',
    accentColor: '#b45309',
    iconBg: 'linear-gradient(135deg, #451a03 0%, #b45309 100%)',
    tags: ['Listings', 'Virtual Tours', 'Mortgage Calculator', 'Agent Portal'],
    direction: 'Editorial / Luxury',
    supportingDirection: 'Immersive / Cinematic',
  },
  {
    id: 'build-craft',
    name: 'BuildCraft',
    route: '/construction',
    industry: 'Construction & Project Management',
    group: 'Real Estate & Construction',
    description: 'Industrial-editorial construction firm site with a project portfolio, milestone timelines, a quote request flow and an admin dashboard.',
    status: 'ready',
    statusLabel: 'Ready for Preview',
    accentColor: '#a16207',
    iconBg: 'linear-gradient(135deg, #422006 0%, #a16207 100%)',
    tags: ['Project Management', 'Resource Planning', 'Site Tracking', 'Costing'],
    direction: 'Industrial / Brutalist',
    supportingDirection: 'Enterprise / Functional',
  },

  // ── Food & Hospitality ──
  {
    id: 'food-order',
    name: 'FoodOrder',
    route: '/food',
    industry: 'Restaurant & Food Delivery',
    group: 'Food & Hospitality',
    description: 'Multi-restaurant food delivery marketplace with menu browsing, cart checkout, live order tracking and a restaurant admin dashboard.',
    status: 'ready',
    statusLabel: 'Ready for Preview',
    accentColor: '#dc2626',
    iconBg: 'linear-gradient(135deg, #7f1d1d 0%, #dc2626 100%)',
    tags: ['Digital Menu', 'Ordering', 'Delivery', 'Kitchen Display'],
    direction: 'Commerce-first',
    supportingDirection: 'Human-centred',
  },
  {
    id: 'stay-book',
    name: 'StayBook',
    route: '/hospitality',
    industry: 'Hotels & Accommodation',
    group: 'Food & Hospitality',
    description: 'Editorial luxury hotel booking site with a cinematic hero, hotel and room showcase, a reservation flow and an admin dashboard.',
    status: 'ready',
    statusLabel: 'Ready for Preview',
    accentColor: '#9333ea',
    iconBg: 'linear-gradient(135deg, #3b0764 0%, #9333ea 100%)',
    tags: ['Bookings', 'Room Management', 'Guest Services', 'Revenue Analytics'],
    direction: 'Editorial / Luxury',
    supportingDirection: 'Immersive / Cinematic',
  },

  // ── Professional & Operations ──
  {
    id: 'pro-connect',
    name: 'ProConnect',
    route: '/professional',
    industry: 'Professional Services & Consulting',
    group: 'Professional & Operations',
    description: 'Swiss-minimalist consulting firm site with services, case studies, expert bios, a consultation request flow and an admin dashboard.',
    status: 'ready',
    statusLabel: 'Ready for Preview',
    accentColor: '#475569',
    iconBg: 'linear-gradient(135deg, #1e293b 0%, #475569 100%)',
    tags: ['Client Management', 'Time Tracking', 'Invoicing', 'Proposals'],
    direction: 'Swiss / Minimalist',
    supportingDirection: 'Enterprise / Functional',
  },
  {
    id: 'service-track',
    name: 'ServiceTrack',
    route: '/operations',
    industry: 'Field Service & Operations',
    group: 'Professional & Operations',
    description: 'Enterprise IT service management platform with a bento feature showcase, ticket submission and tracking, a public status page and an agent console.',
    status: 'ready',
    statusLabel: 'Ready for Preview',
    accentColor: '#0369a1',
    iconBg: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 100%)',
    tags: ['Job Scheduling', 'Dispatch', 'Work Orders', 'Service Reports'],
    direction: 'Enterprise / Functional',
    supportingDirection: 'Bento / Modular',
  },

  // ── Travel ──
  {
    id: 'travel-mate',
    name: 'TravelMate',
    route: '/travel',
    industry: 'Travel & Tourism',
    group: 'Travel',
    description: 'Editorial adventure-travel site with a cinematic hero, day-by-day trip itineraries, a booking request flow and a trip admin dashboard.',
    status: 'ready',
    statusLabel: 'Ready for Preview',
    accentColor: '#0d9488',
    iconBg: 'linear-gradient(135deg, #134e4a 0%, #0d9488 100%)',
    tags: ['Destination Discovery', 'Bookings', 'Itinerary', 'Travel Guides'],
    direction: 'Immersive / Cinematic',
    supportingDirection: 'Editorial / Luxury',
  },
];

export function getDemosByGroup(group: string): DemoEntry[] {
  return DEMOS.filter(d => d.group === group);
}

export function getDemosByStatus(status: DemoStatus): DemoEntry[] {
  return DEMOS.filter(d => d.status === status);
}

export function searchDemos(query: string): DemoEntry[] {
  const q = query.toLowerCase();
  return DEMOS.filter(d =>
    d.name.toLowerCase().includes(q) ||
    d.industry.toLowerCase().includes(q) ||
    d.description.toLowerCase().includes(q) ||
    d.tags.some(t => t.toLowerCase().includes(q))
  );
}

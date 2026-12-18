import type { MfgCustomer } from '../types';

function daysAgo(d: number): string {
  return new Date(Date.now() - d * 86400000).toISOString();
}

export const SEED_CUSTOMERS: MfgCustomer[] = [
  {
    id: 'mc-001', companyName: 'Bharath Heavy Engineering Pvt Ltd', contactPerson: 'Suresh Menon',
    email: 'suresh.m@demo-bhe.com', phone: '+91 44 2812 0001',
    industry: 'Automotive', city: 'Chennai', status: 'active', createdAt: daysAgo(180),
  },
  {
    id: 'mc-002', companyName: 'Precision Tools & Dies', contactPerson: 'Ramesh Kulkarni',
    email: 'ramesh@demo-ptd.com', phone: '+91 20 2567 0002',
    industry: 'Aerospace', city: 'Pune', status: 'prospect', createdAt: daysAgo(45),
  },
  {
    id: 'mc-003', companyName: 'Southern Pumps Manufacturing', contactPerson: 'Anitha Rajan',
    email: 'anitha.r@demo-spm.com', phone: '+91 422 234 0003',
    industry: 'Construction', city: 'Coimbatore', status: 'active', createdAt: daysAgo(120),
  },
  {
    id: 'mc-004', companyName: 'Nova Sheet Metal Works', contactPerson: 'Farhan Sheikh',
    email: 'farhan@demo-nsm.com', phone: '+91 79 2652 0004',
    industry: 'Electrical', city: 'Ahmedabad', status: 'prospect', createdAt: daysAgo(30),
  },
  {
    id: 'mc-005', companyName: 'Shree Pharma Packaging', contactPerson: 'Meena Desai',
    email: 'meena@demo-spp.com', phone: '+91 265 230 0005',
    industry: 'Packaging', city: 'Vadodara', status: 'active', createdAt: daysAgo(200),
  },
  {
    id: 'mc-006', companyName: 'Delta Automation Solutions', contactPerson: 'Kiran Rao',
    email: 'kiran.rao@demo-das.com', phone: '+91 80 4123 0006',
    industry: 'Electrical', city: 'Bengaluru', status: 'active', createdAt: daysAgo(90),
  },
  {
    id: 'mc-007', companyName: 'Loom Masters Textile Pvt Ltd', contactPerson: 'Jagdish Patel',
    email: 'jagdish@demo-lmt.com', phone: '+91 261 245 0007',
    industry: 'Textile', city: 'Surat', status: 'inactive', createdAt: daysAgo(300),
  },
  {
    id: 'mc-008', companyName: 'RK Engineering Works', contactPerson: 'Ravi Kumar',
    email: 'ravi@demo-rke.com', phone: '+91 11 2345 0008',
    industry: 'Automotive', city: 'Delhi', status: 'active', createdAt: daysAgo(150),
  },
];

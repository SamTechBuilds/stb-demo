import type { DealerLocation } from '../types';

export const LOCATIONS: DealerLocation[] = [
  {
    id: 'loc-01', name: 'MotorDealer — City Centre', address: '42 Riverside Avenue',
    city: 'Metro City', phone: '+91 98765 11000', hours: 'Mon–Sat: 9:00 AM – 7:00 PM',
  },
  {
    id: 'loc-02', name: 'MotorDealer — Highway Showroom', address: '118 Ring Road, Sector 9',
    city: 'Metro City', phone: '+91 98765 11100', hours: 'Mon–Sun: 9:30 AM – 8:00 PM',
  },
  {
    id: 'loc-03', name: 'MotorDealer — Motorcycle Studio', address: '7 Harbour Lane',
    city: 'Port Grove', phone: '+91 98765 11200', hours: 'Tue–Sun: 10:00 AM – 6:30 PM',
  },
];

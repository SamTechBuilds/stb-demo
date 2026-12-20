import type { Vehicle } from '../types';

function img(hue: string, n: number, label: string): string {
  return `https://placehold.co/900x600/hsl(${encodeURIComponent(hue)})/white?text=${encodeURIComponent(label)}+${n}`;
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
const photo = (name: string) => `${BASE}/photos/${name}`;

const now = new Date();
function daysAgo(d: number): string {
  return new Date(now.getTime() - d * 86400000).toISOString();
}

export const VEHICLES: Vehicle[] = [
  // ── Motorcycles — New ──
  {
    id: 'v-001', slug: 'ridgeback-r9-cruiser', name: 'Ridgeback R9 Cruiser', brand: 'Ridgeback',
    kind: 'motorcycle', category: 'Cruiser', condition: 'new', year: 2026, price: 1249000,
    color: 'Obsidian Black', images: [photo('bobber-wheel.jpg'), img('0,0%,16%', 2, 'Ridgeback+R9')],
    description: 'A long, low cruiser built around a torque-rich 998cc V-twin — effortless highway miles with a planted stance and deep, unhurried exhaust note.',
    specifications: { Engine: '998cc V-Twin, liquid-cooled', Power: '82 bhp @ 6,250 rpm', Torque: '98 Nm @ 4,000 rpm', Transmission: '6-speed', 'Fuel Capacity': '18.5 L', 'Kerb Weight': '268 kg', Brakes: 'Dual disc, ABS' },
    features: ['Keyless ignition', 'Cruise control', 'Ride-by-wire throttle', 'LED lighting', 'Heated grips (optional)'],
    status: 'available', featured: true, createdAt: daysAgo(4),
  },
  {
    id: 'v-002', slug: 'velora-gt-sport', name: 'Velora GT Sport', brand: 'Velora',
    kind: 'motorcycle', category: 'Sport', condition: 'new', year: 2026, price: 1685000,
    color: 'Racing Red', images: [photo('motorcycle-showroom.jpg'), photo('night-ride.jpg')],
    description: 'Track-bred supersport with a 599cc inline-four and a full suite of electronic rider aids, built for those who want the circuit on the street.',
    specifications: { Engine: '599cc Inline-4', Power: '124 bhp @ 13,000 rpm', Torque: '66 Nm @ 10,500 rpm', Transmission: '6-speed, quickshifter', 'Fuel Capacity': '16 L', 'Kerb Weight': '196 kg', Brakes: 'Radial 4-piston, cornering ABS' },
    features: ['Quickshifter', 'Traction control', 'Riding modes', 'TFT dash', 'Slipper clutch'],
    status: 'available', featured: true, createdAt: daysAgo(9),
  },
  {
    id: 'v-003', slug: 'terrak-x-adventure', name: 'Terrak X Adventure', brand: 'Terrak',
    kind: 'motorcycle', category: 'Adventure', condition: 'new', year: 2025, price: 1540000,
    color: 'Desert Sand', images: [img('40,30%,35%', 1, 'Terrak+X'), img('40,30%,28%', 2, 'Terrak+X')],
    description: 'A go-anywhere adventure tourer with long-travel suspension, a tall windscreen and the range to cross continents, not just commutes.',
    specifications: { Engine: '799cc Parallel-twin', Power: '90 bhp @ 8,250 rpm', Torque: '82 Nm @ 6,500 rpm', Transmission: '6-speed', 'Fuel Capacity': '23 L', 'Kerb Weight': '229 kg', Brakes: 'Dual disc, switchable ABS' },
    features: ['Off-road ABS mode', 'Spoked wheels', 'Centre stand', 'Luggage mounts', 'Tall windscreen'],
    status: 'available', featured: true, createdAt: daysAgo(15),
  },
  {
    id: 'v-004', slug: 'momentum-city-125', name: 'Momentum City 125', brand: 'Momentum',
    kind: 'motorcycle', category: 'Commuter', condition: 'new', year: 2026, price: 142000,
    color: 'Pearl White', images: [img('200,20%,55%', 1, 'Momentum+City')],
    description: 'An economical, nimble commuter built for daily city riding — light clutch, strong mileage and a seat height that suits most riders.',
    specifications: { Engine: '124cc Single-cylinder', Power: '11.3 bhp @ 7,500 rpm', Torque: '11.1 Nm @ 6,000 rpm', Transmission: '5-speed', 'Fuel Capacity': '11 L', Mileage: '55 km/l (claimed)', Brakes: 'Front disc, rear drum' },
    features: ['Digital instrument cluster', 'USB charging port', 'Low seat height'],
    status: 'available', featured: false, createdAt: daysAgo(20),
  },
  {
    id: 'v-005', slug: 'ridgeback-scout-250', name: 'Ridgeback Scout 250', brand: 'Ridgeback',
    kind: 'motorcycle', category: 'Cruiser', condition: 'new', year: 2025, price: 289000,
    color: 'Matte Grey', images: [img('210,10%,35%', 1, 'Scout+250')],
    description: 'The entry point to the Ridgeback cruiser line — a single-cylinder cruiser with classic proportions and an approachable, torquey delivery.',
    specifications: { Engine: '249cc Single-cylinder', Power: '20.2 bhp @ 7,000 rpm', Torque: '19.9 Nm @ 4,000 rpm', Transmission: '5-speed', 'Fuel Capacity': '13 L', 'Kerb Weight': '181 kg', Brakes: 'Dual disc, single-channel ABS' },
    features: ['Classic teardrop tank', 'Dual-channel ABS (optional)', 'LED headlamp'],
    status: 'available', featured: false, createdAt: daysAgo(26),
  },

  // ── Motorcycles — Used ──
  {
    id: 'v-006', slug: 'velora-gt-sport-2022', name: 'Velora GT Sport', brand: 'Velora',
    kind: 'motorcycle', category: 'Sport', condition: 'used', year: 2022, price: 1180000, mileageKm: 8400,
    color: 'Racing Red', images: [img('0,60%,30%', 1, 'Velora+GT+Used')],
    description: 'Single-owner, dealer-serviced example with full maintenance history. Stock exhaust, no track use, garage-kept.',
    specifications: { Engine: '599cc Inline-4', Transmission: '6-speed, quickshifter', 'Odometer': '8,400 km', 'Service History': 'Full, dealer-maintained', Owners: '1' },
    features: ['Quickshifter', 'Traction control', 'TFT dash'],
    status: 'available', featured: false, createdAt: daysAgo(6),
  },
  {
    id: 'v-007', slug: 'terrak-x-adventure-2021', name: 'Terrak X Adventure', brand: 'Terrak',
    kind: 'motorcycle', category: 'Adventure', condition: 'used', year: 2021, price: 1120000, mileageKm: 18200,
    color: 'Desert Sand', images: [img('40,25%,30%', 1, 'Terrak+X+Used')],
    description: 'Well-travelled example fitted with aftermarket crash guards and a touring screen. Tyres replaced within the last 2,000 km.',
    specifications: { Engine: '799cc Parallel-twin', Transmission: '6-speed', 'Odometer': '18,200 km', 'Service History': 'Full', Owners: '2' },
    features: ['Crash guards fitted', 'Touring screen', 'Luggage rack'],
    status: 'reserved', featured: false, createdAt: daysAgo(12),
  },
  {
    id: 'v-008', slug: 'momentum-city-125-2023', name: 'Momentum City 125', brand: 'Momentum',
    kind: 'motorcycle', category: 'Commuter', condition: 'used', year: 2023, price: 98000, mileageKm: 6100,
    color: 'Pearl White', images: [img('200,15%,50%', 1, 'Momentum+Used')],
    description: 'Low-mileage city commuter, first owner, all original parts. Ideal first bike or daily runabout.',
    specifications: { Engine: '124cc Single-cylinder', Transmission: '5-speed', 'Odometer': '6,100 km', 'Service History': 'Full', Owners: '1' },
    features: ['Digital cluster', 'USB charging port'],
    status: 'available', featured: false, createdAt: daysAgo(3),
  },

  // ── Cars — New ──
  {
    id: 'v-009', slug: 'alcova-vantis-sedan', name: 'Alcova Vantis', brand: 'Alcova',
    kind: 'car', category: 'Sedan', condition: 'new', year: 2026, price: 2450000,
    color: 'Midnight Blue', images: [img('220,40%,22%', 1, 'Alcova+Vantis'), img('220,40%,18%', 2, 'Alcova+Vantis')],
    description: 'A quiet, confident executive sedan — refined ride, a cabin built for long drives, and enough performance to never feel left behind.',
    specifications: { Engine: '1.998L Turbo-petrol', Power: '190 bhp @ 5,200 rpm', Torque: '320 Nm @ 1,500 rpm', Transmission: '7-speed dual-clutch automatic', Mileage: '14.2 km/l (claimed)', Seating: '5', Airbags: '6' },
    features: ['Panoramic sunroof', 'Ventilated front seats', 'Adaptive cruise control', '360° camera', 'Wireless charging'],
    status: 'available', featured: true, createdAt: daysAgo(5),
  },
  {
    id: 'v-010', slug: 'terrak-overland-suv', name: 'Terrak Overland', brand: 'Terrak',
    kind: 'car', category: 'SUV', condition: 'new', year: 2026, price: 3180000,
    color: 'Forest Green', images: [img('150,30%,22%', 1, 'Terrak+Overland'), img('150,30%,18%', 2, 'Terrak+Overland')],
    description: 'A genuinely capable SUV with low-range four-wheel drive and a cabin spacious enough for every member of the family and their luggage.',
    specifications: { Engine: '2.2L Diesel, 4WD', Power: '172 bhp @ 3,750 rpm', Torque: '400 Nm @ 1,750-2,500 rpm', Transmission: '6-speed automatic', Seating: '7', 'Ground Clearance': '220 mm', Airbags: '7' },
    features: ['Low-range 4WD', 'Hill descent control', 'Third-row seating', 'Roof rails', 'Terrain select modes'],
    status: 'available', featured: true, createdAt: daysAgo(11),
  },
  {
    id: 'v-011', slug: 'velora-spark-hatchback', name: 'Velora Spark', brand: 'Velora',
    kind: 'car', category: 'Hatchback', condition: 'new', year: 2026, price: 895000,
    color: 'Citrus Yellow', images: [img('50,60%,45%', 1, 'Velora+Spark')],
    description: 'A city-friendly hatchback with sharp handling and a surprisingly spacious boot — easy to park, satisfying to drive.',
    specifications: { Engine: '1.2L Petrol', Power: '88 bhp @ 6,000 rpm', Torque: '113 Nm @ 4,400 rpm', Transmission: '5-speed manual / CVT', Mileage: '19.8 km/l (claimed)', Seating: '5', Airbags: '2' },
    features: ['Touchscreen infotainment', 'Rear parking sensors', 'Alloy wheels'],
    status: 'available', featured: false, createdAt: daysAgo(18),
  },
  {
    id: 'v-012', slug: 'alcova-vantis-wagon', name: 'Alcova Vantis Estate', brand: 'Alcova',
    kind: 'car', category: 'Estate', condition: 'new', year: 2025, price: 2680000,
    color: 'Graphite Silver', images: [img('210,10%,35%', 1, 'Alcova+Estate')],
    description: 'The Vantis sedan\'s cargo-focused sibling — identical road manners, with a load bay built for weekends away.',
    specifications: { Engine: '1.998L Turbo-petrol', Power: '190 bhp @ 5,200 rpm', Transmission: '7-speed dual-clutch automatic', 'Boot Space': '565 L (1,710 L seats down)', Seating: '5', Airbags: '6' },
    features: ['Panoramic sunroof', 'Powered tailgate', 'Roof rails', 'Adaptive cruise control'],
    status: 'available', featured: false, createdAt: daysAgo(22),
  },

  // ── Cars — Used ──
  {
    id: 'v-013', slug: 'terrak-overland-suv-2022', name: 'Terrak Overland', brand: 'Terrak',
    kind: 'car', category: 'SUV', condition: 'used', year: 2022, price: 2720000, mileageKm: 32000,
    color: 'Forest Green', images: [img('150,25%,20%', 1, 'Terrak+Used')],
    description: 'Single-owner SUV with a complete service record and recently replaced tyres. No off-road abuse — city and highway use only.',
    specifications: { Engine: '2.2L Diesel, 4WD', Transmission: '6-speed automatic', 'Odometer': '32,000 km', 'Service History': 'Full, dealer-maintained', Owners: '1' },
    features: ['Low-range 4WD', 'Third-row seating', 'Roof rails'],
    status: 'available', featured: false, createdAt: daysAgo(8),
  },
  {
    id: 'v-014', slug: 'alcova-vantis-sedan-2021', name: 'Alcova Vantis', brand: 'Alcova',
    kind: 'car', category: 'Sedan', condition: 'used', year: 2021, price: 1890000, mileageKm: 41200,
    color: 'Midnight Blue', images: [img('220,30%,18%', 1, 'Alcova+Used')],
    description: 'Well-maintained executive sedan, second owner, all scheduled services completed on time. Minor front-bumper respray disclosed.',
    specifications: { Engine: '1.998L Turbo-petrol', Transmission: '7-speed dual-clutch automatic', 'Odometer': '41,200 km', 'Service History': 'Full', Owners: '2' },
    features: ['Panoramic sunroof', 'Ventilated front seats', '360° camera'],
    status: 'sold', featured: false, createdAt: daysAgo(30),
  },
  {
    id: 'v-015', slug: 'velora-spark-hatchback-2023', name: 'Velora Spark', brand: 'Velora',
    kind: 'car', category: 'Hatchback', condition: 'used', year: 2023, price: 720000, mileageKm: 14500,
    color: 'Citrus Yellow', images: [img('50,50%,42%', 1, 'Spark+Used')],
    description: 'Nearly-new hatchback, first owner, still under manufacturer warranty. Garage-kept with no reported accidents.',
    specifications: { Engine: '1.2L Petrol', Transmission: '5-speed manual', 'Odometer': '14,500 km', 'Service History': 'Full', Owners: '1' },
    features: ['Touchscreen infotainment', 'Rear parking sensors'],
    status: 'available', featured: false, createdAt: daysAgo(2),
  },
  {
    id: 'v-016', slug: 'ridgeback-r9-cruiser-2020', name: 'Ridgeback R9 Cruiser', brand: 'Ridgeback',
    kind: 'motorcycle', category: 'Cruiser', condition: 'used', year: 2020, price: 980000, mileageKm: 21800,
    color: 'Obsidian Black', images: [img('0,0%,14%', 1, 'R9+Used')],
    description: 'Well-cared-for cruiser with aftermarket exhaust fitted by an authorised dealer. Comes with original parts included.',
    specifications: { Engine: '998cc V-Twin, liquid-cooled', Transmission: '6-speed', 'Odometer': '21,800 km', 'Service History': 'Full', Owners: '1' },
    features: ['Aftermarket exhaust (reversible)', 'Cruise control', 'LED lighting'],
    status: 'available', featured: false, createdAt: daysAgo(14),
  },
];

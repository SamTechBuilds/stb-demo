import type { Product } from '../types';

function img(cat: string, n: number): string {
  // Deterministic placeholder images using product category hues
  const hues: Record<string, string> = {
    engine: '210,30%,25%',
    braking: '0,40%,30%',
    electrical: '45,50%,28%',
    suspension: '160,30%,25%',
    filters: '90,25%,30%',
    accessories: '270,25%,30%',
  };
  const hsl = hues[cat] || '210,20%,30%';
  return `https://placehold.co/600x600/hsl(${encodeURIComponent(hsl)})/white?text=Part+${n}`;
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
const photo = (name: string) => `${BASE}/photos/${name}`;

const now = new Date();
function daysAgo(d: number): string {
  return new Date(now.getTime() - d * 86400000).toISOString();
}

export const PRODUCTS: Product[] = [
  // ── Engine Parts ──
  {
    id: 'p-001', name: 'Performance Piston Assembly Kit', slug: 'performance-piston-assembly-kit',
    partNumber: 'AP-ENG-1001', brand: 'MotorCraft Pro', category: 'Engine Parts', subcategory: 'Pistons',
    description: 'High-performance forged aluminium piston assembly with rings and wrist pin. Precision-machined for improved compression and durability. Fits popular 150cc-200cc motorcycle engines.',
    price: 3450, mrp: 4200, stock: 24, images: [img('engine', 1), img('engine', 2)],
    compatibility: ['Hero Splendor 150', 'Bajaj Pulsar 150', 'TVS Apache 160'],
    specifications: { Material: 'Forged aluminium', Size: 'Standard bore', 'Ring set': 'Included', Weight: '340g' },
    featured: true, bestSeller: true, createdAt: daysAgo(90),
  },
  {
    id: 'p-002', name: 'Engine Timing Chain Set', slug: 'engine-timing-chain-set',
    partNumber: 'AP-ENG-1002', brand: 'DriveLink', category: 'Engine Parts', subcategory: 'Timing',
    description: 'Complete timing chain set including chain, tensioner and guides. Manufactured to OE specifications for precise valve timing and reduced noise.',
    price: 1850, mrp: 2400, stock: 36, images: [img('engine', 3)],
    compatibility: ['Maruti Alto 800', 'Maruti WagonR', 'Hyundai Santro'],
    specifications: { Links: '104', Pitch: '9.525mm', Type: 'Roller chain', 'Tensioner included': 'Yes' },
    featured: false, bestSeller: true, createdAt: daysAgo(60),
  },
  {
    id: 'p-003', name: 'Cylinder Head Gasket Set', slug: 'cylinder-head-gasket-set',
    partNumber: 'AP-ENG-1003', brand: 'SealTech', category: 'Engine Parts', subcategory: 'Gaskets',
    description: 'Multi-layer steel head gasket set with all required seals. Provides superior sealing under high compression and temperature conditions.',
    price: 980, mrp: 1300, stock: 50, images: [img('engine', 4)],
    compatibility: ['Honda City', 'Honda Amaze', 'Maruti Ciaz'],
    specifications: { Material: 'Multi-layer steel', Thickness: '1.2mm', Bore: '73mm', 'Heat resistance': 'Up to 300C' },
    featured: false, bestSeller: false, createdAt: daysAgo(45),
  },
  {
    id: 'p-004', name: 'Camshaft Bearing Set', slug: 'camshaft-bearing-set',
    partNumber: 'AP-ENG-1004', brand: 'MotorCraft Pro', category: 'Engine Parts', subcategory: 'Bearings',
    description: 'Precision-engineered camshaft bearing set with tri-metal construction for extended service life and reduced friction.',
    price: 2200, mrp: 2800, stock: 18, images: [img('engine', 5)],
    compatibility: ['Tata Nexon', 'Tata Altroz', 'Mahindra XUV300'],
    specifications: { Material: 'Tri-metal', Finish: 'Overlay plated', Set: '5 bearings', 'Oil clearance': '0.025-0.063mm' },
    featured: false, bestSeller: false, createdAt: daysAgo(30),
  },

  // ── Braking Systems ──
  {
    id: 'p-005', name: 'Front Disc Brake Pad Set', slug: 'front-disc-brake-pad-set',
    partNumber: 'AP-BRK-2001', brand: 'StopForce', category: 'Braking Systems', subcategory: 'Brake Pads',
    description: 'Semi-metallic front disc brake pads with chamfered edges for quiet operation. Excellent stopping power in both wet and dry conditions.',
    price: 850, mrp: 1100, stock: 80, images: [photo('brake-disc.jpg'), img('braking', 2)],
    compatibility: ['Maruti Swift', 'Maruti Baleno', 'Hyundai i20'],
    specifications: { Material: 'Semi-metallic', Position: 'Front', 'Wear indicator': 'Yes', Thickness: '12mm' },
    featured: true, bestSeller: true, createdAt: daysAgo(120),
  },
  {
    id: 'p-006', name: 'Rear Drum Brake Shoe Set', slug: 'rear-drum-brake-shoe-set',
    partNumber: 'AP-BRK-2002', brand: 'StopForce', category: 'Braking Systems', subcategory: 'Brake Shoes',
    description: 'Bonded rear brake shoe set for drum brakes. Heat-resistant friction material ensures consistent braking across a wide temperature range.',
    price: 620, mrp: 800, stock: 65, images: [img('braking', 3)],
    compatibility: ['Maruti Alto', 'Maruti Celerio', 'Renault Kwid'],
    specifications: { Material: 'Bonded organic', Position: 'Rear', Width: '30mm', 'Lining thickness': '5mm' },
    featured: false, bestSeller: false, createdAt: daysAgo(100),
  },
  {
    id: 'p-007', name: 'Hydraulic Brake Master Cylinder', slug: 'hydraulic-brake-master-cylinder',
    partNumber: 'AP-BRK-2003', brand: 'FlowDrive', category: 'Braking Systems', subcategory: 'Master Cylinder',
    description: 'Complete brake master cylinder assembly with reservoir. Factory-tested to exceed OEM pressure and durability standards.',
    price: 2800, mrp: 3500, stock: 12, images: [img('braking', 4)],
    compatibility: ['Hero Splendor', 'Bajaj Platina', 'TVS Star City'],
    specifications: { Bore: '14mm', Material: 'Aluminium body', Reservoir: 'Integrated', Pressure: 'Tested to 100 bar' },
    featured: false, bestSeller: false, createdAt: daysAgo(80),
  },
  {
    id: 'p-008', name: 'Stainless Steel Brake Line Kit', slug: 'stainless-steel-brake-line-kit',
    partNumber: 'AP-BRK-2004', brand: 'FlowDrive', category: 'Braking Systems', subcategory: 'Brake Lines',
    description: 'Braided stainless steel brake hose kit for improved pedal feel and consistent pressure delivery. PTFE inner liner eliminates expansion under pressure.',
    price: 1650, mrp: 2100, stock: 20, images: [img('braking', 5)],
    compatibility: ['Royal Enfield Classic 350', 'Royal Enfield Meteor 350'],
    specifications: { Material: 'Stainless steel braided', Inner: 'PTFE', Length: '450mm front / 650mm rear', Fittings: 'Banjo type' },
    featured: true, bestSeller: false, createdAt: daysAgo(50),
  },

  // ── Electrical Components ──
  {
    id: 'p-009', name: 'High-Output Alternator Assembly', slug: 'high-output-alternator-assembly',
    partNumber: 'AP-ELC-3001', brand: 'VoltEdge', category: 'Electrical Components', subcategory: 'Alternators',
    description: 'Remanufactured high-output alternator with upgraded rectifier and voltage regulator. Delivers 20% more charging capacity for vehicles with additional accessories.',
    price: 4800, mrp: 6200, stock: 8, images: [img('electrical', 1)],
    compatibility: ['Maruti Ertiga', 'Toyota Innova', 'Mahindra Scorpio'],
    specifications: { Output: '90A', Voltage: '12V', Pulley: 'V-belt', Regulator: 'Internal IC' },
    featured: true, bestSeller: false, createdAt: daysAgo(40),
  },
  {
    id: 'p-010', name: 'LED Headlight Conversion Kit', slug: 'led-headlight-conversion-kit',
    partNumber: 'AP-ELC-3002', brand: 'BrightBeam', category: 'Electrical Components', subcategory: 'Lighting',
    description: 'Plug-and-play LED headlight kit with 6000K colour temperature. Built-in cooling fan and aluminium heat sink for sustained brightness.',
    price: 2200, mrp: 3000, stock: 45, images: [img('electrical', 2), img('electrical', 3)],
    compatibility: ['Universal H4 fitment', 'Bajaj Pulsar', 'TVS Apache', 'Honda CB Hornet'],
    specifications: { Lumens: '4000lm per bulb', 'Colour temp': '6000K', 'Base type': 'H4', Wattage: '36W' },
    featured: true, bestSeller: true, createdAt: daysAgo(20),
  },
  {
    id: 'p-011', name: 'Ignition Coil Pack', slug: 'ignition-coil-pack',
    partNumber: 'AP-ELC-3003', brand: 'VoltEdge', category: 'Electrical Components', subcategory: 'Ignition',
    description: 'Direct ignition coil pack with integrated module. Provides stronger spark for improved combustion and fuel efficiency.',
    price: 1400, mrp: 1800, stock: 30, images: [img('electrical', 4)],
    compatibility: ['Maruti Swift', 'Maruti Dzire', 'Maruti Vitara Brezza'],
    specifications: { Type: 'Coil-on-plug', 'Primary resistance': '0.5 ohm', 'Secondary resistance': '6.5K ohm', Output: '38kV' },
    featured: false, bestSeller: false, createdAt: daysAgo(55),
  },
  {
    id: 'p-012', name: 'Starter Motor Assembly', slug: 'starter-motor-assembly',
    partNumber: 'AP-ELC-3004', brand: 'BrightBeam', category: 'Electrical Components', subcategory: 'Starters',
    description: 'Compact permanent magnet starter motor. High torque design for reliable starting in extreme temperatures.',
    price: 3200, mrp: 4000, stock: 14, images: [img('electrical', 5)],
    compatibility: ['Tata Tiago', 'Tata Tigor', 'Hyundai Grand i10'],
    specifications: { Power: '1.0kW', Voltage: '12V', Type: 'Permanent magnet', Teeth: '9' },
    featured: false, bestSeller: false, createdAt: daysAgo(70),
  },

  // ── Suspension ──
  {
    id: 'p-013', name: 'Front Shock Absorber Pair', slug: 'front-shock-absorber-pair',
    partNumber: 'AP-SUS-4001', brand: 'RideSmooth', category: 'Suspension', subcategory: 'Shock Absorbers',
    description: 'Gas-charged front shock absorber pair with multi-stage valving for superior ride comfort and handling. Corrosion-resistant chrome piston rod.',
    price: 3600, mrp: 4500, stock: 16, images: [img('suspension', 1), img('suspension', 2)],
    compatibility: ['Maruti Swift', 'Maruti Baleno', 'Maruti Dzire'],
    specifications: { Type: 'Twin-tube gas', Length: '340mm', Damping: 'Multi-stage', 'Piston rod': 'Chrome plated' },
    featured: true, bestSeller: true, createdAt: daysAgo(35),
  },
  {
    id: 'p-014', name: 'Rear Coil Spring Set', slug: 'rear-coil-spring-set',
    partNumber: 'AP-SUS-4002', brand: 'RideSmooth', category: 'Suspension', subcategory: 'Springs',
    description: 'Progressive-rate rear coil spring set. Shot-peened and epoxy-coated for fatigue resistance. Maintains factory ride height under load.',
    price: 2400, mrp: 3100, stock: 22, images: [img('suspension', 3)],
    compatibility: ['Hyundai Creta', 'Kia Seltos', 'Tata Nexon'],
    specifications: { Type: 'Progressive rate', Coating: 'Epoxy', 'Wire diameter': '12.5mm', 'Free length': '380mm' },
    featured: false, bestSeller: false, createdAt: daysAgo(65),
  },
  {
    id: 'p-015', name: 'Front Lower Control Arm', slug: 'front-lower-control-arm',
    partNumber: 'AP-SUS-4003', brand: 'ChassisMax', category: 'Suspension', subcategory: 'Control Arms',
    description: 'Stamped steel front lower control arm with pre-pressed ball joint and new bushings. Direct OE replacement for precise alignment.',
    price: 2900, mrp: 3800, stock: 10, images: [img('suspension', 4)],
    compatibility: ['Toyota Fortuner', 'Toyota Innova Crysta'],
    specifications: { Material: 'Stamped steel', 'Ball joint': 'Included', Bushings: 'Polyurethane', Side: 'Left or Right' },
    featured: false, bestSeller: false, createdAt: daysAgo(25),
  },
  {
    id: 'p-016', name: 'Steering Rack Boot Kit', slug: 'steering-rack-boot-kit',
    partNumber: 'AP-SUS-4004', brand: 'ChassisMax', category: 'Suspension', subcategory: 'Steering',
    description: 'Replacement steering rack boot kit with clips. Protects rack assembly from dirt and moisture ingress.',
    price: 450, mrp: 600, stock: 60, images: [img('suspension', 5)],
    compatibility: ['Honda City', 'Honda Jazz', 'Honda WR-V'],
    specifications: { Material: 'EPDM rubber', 'Inner diameter': '28mm', 'Outer diameter': '48mm', Clips: 'Stainless steel' },
    featured: false, bestSeller: false, createdAt: daysAgo(85),
  },

  // ── Filters ──
  {
    id: 'p-017', name: 'Premium Air Filter Element', slug: 'premium-air-filter-element',
    partNumber: 'AP-FLT-5001', brand: 'PureFlow', category: 'Filters', subcategory: 'Air Filters',
    description: 'High-efficiency pleated air filter with progressive density media. Traps particles down to 10 microns while maintaining excellent airflow.',
    price: 380, mrp: 500, stock: 120, images: [img('filters', 1)],
    compatibility: ['Maruti Swift', 'Maruti Dzire', 'Maruti Baleno', 'Maruti Vitara Brezza'],
    specifications: { Media: 'Cellulose-synthetic blend', Efficiency: '99.2%', Airflow: '280 CFM', 'Service interval': '15,000 km' },
    featured: false, bestSeller: true, createdAt: daysAgo(15),
  },
  {
    id: 'p-018', name: 'Spin-On Engine Oil Filter', slug: 'spin-on-engine-oil-filter',
    partNumber: 'AP-FLT-5002', brand: 'PureFlow', category: 'Filters', subcategory: 'Oil Filters',
    description: 'Full-flow spin-on oil filter with anti-drain back valve. Silicone anti-drain valve prevents dry starts.',
    price: 280, mrp: 380, stock: 150, images: [img('filters', 2)],
    compatibility: ['Hyundai i20', 'Hyundai Verna', 'Kia Sonet'],
    specifications: { Type: 'Spin-on', Media: 'Synthetic blend', 'Anti-drain': 'Silicone valve', 'Burst pressure': '21 bar' },
    featured: false, bestSeller: true, createdAt: daysAgo(10),
  },
  {
    id: 'p-019', name: 'Cabin Pollen Filter', slug: 'cabin-pollen-filter',
    partNumber: 'AP-FLT-5003', brand: 'CleanAir', category: 'Filters', subcategory: 'Cabin Filters',
    description: 'Activated carbon cabin air filter that removes pollen, dust and odours. Electrostatic media captures fine particulate matter.',
    price: 520, mrp: 700, stock: 70, images: [img('filters', 3)],
    compatibility: ['Tata Nexon', 'Tata Harrier', 'Tata Safari'],
    specifications: { Type: 'Activated carbon', Efficiency: '99.5% at 2.5 micron', Media: 'Electrostatic', 'Service interval': '12,000 km' },
    featured: false, bestSeller: false, createdAt: daysAgo(42),
  },
  {
    id: 'p-020', name: 'Fuel Filter Inline', slug: 'fuel-filter-inline',
    partNumber: 'AP-FLT-5004', brand: 'PureFlow', category: 'Filters', subcategory: 'Fuel Filters',
    description: 'Inline fuel filter with precision screen element. Protects injectors from sediment and water contamination.',
    price: 340, mrp: 450, stock: 55, images: [img('filters', 4)],
    compatibility: ['Bajaj Pulsar NS200', 'KTM Duke 200', 'Yamaha FZ25'],
    specifications: { Micron: '10', Flow: '100 LPH', Material: 'Glass-filled nylon', Connection: '8mm push-fit' },
    featured: false, bestSeller: false, createdAt: daysAgo(75),
  },

  // ── Accessories ──
  {
    id: 'p-021', name: 'Premium Leather Seat Cover Set', slug: 'premium-leather-seat-cover-set',
    partNumber: 'AP-ACC-6001', brand: 'AutoLux', category: 'Accessories', subcategory: 'Interior',
    description: 'Custom-fit premium PU leather seat cover set with memory foam padding. Diamond stitch pattern with contrast piping.',
    price: 8500, mrp: 12000, stock: 6, images: [img('accessories', 1), img('accessories', 2)],
    compatibility: ['Maruti Swift (2018+)', 'Hyundai i20 (2020+)', 'Tata Altroz'],
    specifications: { Material: 'PU leather', Padding: 'Memory foam', Pattern: 'Diamond stitch', 'Airbag compatible': 'Yes' },
    featured: true, bestSeller: false, createdAt: daysAgo(28),
  },
  {
    id: 'p-022', name: 'Alloy Wheel Set 15-inch', slug: 'alloy-wheel-set-15-inch',
    partNumber: 'AP-ACC-6002', brand: 'SpinForce', category: 'Accessories', subcategory: 'Wheels',
    description: 'Set of 4 lightweight cast alloy wheels with machine-polished face and gunmetal finish. Engineered for improved handling and aesthetics.',
    price: 18000, mrp: 24000, stock: 4, images: [img('accessories', 3)],
    compatibility: ['4x100 PCD vehicles', 'Maruti Swift', 'Hyundai i20', 'Honda Jazz'],
    specifications: { Size: '15 x 6J', PCD: '4x100', Offset: 'ET40', Weight: '6.2 kg each' },
    featured: true, bestSeller: false, createdAt: daysAgo(18),
  },
  {
    id: 'p-023', name: 'Motorcycle Phone Mount Pro', slug: 'motorcycle-phone-mount-pro',
    partNumber: 'AP-ACC-6003', brand: 'GripTech', category: 'Accessories', subcategory: 'Mounts',
    description: 'Vibration-dampened motorcycle phone mount with quick-release mechanism. Fits 4.7 to 6.7 inch devices. Aluminium construction.',
    price: 1200, mrp: 1600, stock: 40, images: [img('accessories', 4)],
    compatibility: ['Universal handlebar mount (22mm-32mm)'],
    specifications: { Material: 'CNC aluminium', 'Phone size': '4.7-6.7 inch', Rotation: '360 degrees', 'Anti-vibration': 'Silicone dampener' },
    featured: false, bestSeller: true, createdAt: daysAgo(5),
  },
  {
    id: 'p-024', name: 'Car Dash Camera 1080p', slug: 'car-dash-camera-1080p',
    partNumber: 'AP-ACC-6004', brand: 'ViewGuard', category: 'Accessories', subcategory: 'Electronics',
    description: 'Full HD dash camera with 170-degree wide angle, night vision and loop recording. G-sensor locks footage on impact. Includes 32GB memory card.',
    price: 3400, mrp: 4500, stock: 25, images: [img('accessories', 5)],
    compatibility: ['Universal (12V vehicles)'],
    specifications: { Resolution: '1080p Full HD', Angle: '170 degrees', Display: '3 inch IPS', Storage: '32GB included' },
    featured: false, bestSeller: false, createdAt: daysAgo(38),
  },
  {
    id: 'p-025', name: 'Ceramic Coating Protection Kit', slug: 'ceramic-coating-protection-kit',
    partNumber: 'AP-ACC-6005', brand: 'ShieldPro', category: 'Accessories', subcategory: 'Detailing',
    description: 'Professional-grade 9H ceramic coating kit with surface prep spray and microfiber cloths. Provides 2-year hydrophobic protection.',
    price: 2800, mrp: 3600, stock: 15, images: [img('accessories', 6)],
    compatibility: ['All vehicles'],
    specifications: { Hardness: '9H', Protection: 'Up to 2 years', Coverage: '1 car', Contents: 'Coating + prep spray + 4 cloths' },
    featured: false, bestSeller: false, createdAt: daysAgo(48),
  },
];

export const CATEGORIES: Array<{ id: string; name: string; slug: string; icon: string }> = [
  { id: 'cat-1', name: 'Engine Parts', slug: 'engine-parts', icon: 'cog' },
  { id: 'cat-2', name: 'Braking Systems', slug: 'braking-systems', icon: 'disc' },
  { id: 'cat-3', name: 'Electrical Components', slug: 'electrical-components', icon: 'zap' },
  { id: 'cat-4', name: 'Suspension', slug: 'suspension', icon: 'activity' },
  { id: 'cat-5', name: 'Filters', slug: 'filters', icon: 'filter' },
  { id: 'cat-6', name: 'Accessories', slug: 'accessories', icon: 'sparkles' },
];

export const BRANDS = [
  'MotorCraft Pro', 'DriveLink', 'SealTech', 'StopForce', 'FlowDrive',
  'VoltEdge', 'BrightBeam', 'RideSmooth', 'ChassisMax', 'PureFlow',
  'CleanAir', 'AutoLux', 'SpinForce', 'GripTech', 'ViewGuard', 'ShieldPro',
];

import type { Hotel } from '@/demos/hospitality/types';

function img(hue: number, n: number, label: string, w = 900, h = 600) {
  return `https://placehold.co/${w}x${h}/hsl(${hue},38%,28%)/f6f1e7?text=${encodeURIComponent(label)}+${n}`;
}

function room(hue: number, n: number, label: string) {
  return img(hue, n, label, 700, 500);
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
const photo = (name: string) => `${BASE}/photos/${name}`;

export const HOTELS: Hotel[] = [
  {
    id: 'h-01', slug: 'the-aldermoor', name: 'The Aldermoor', location: 'Lake Como', country: 'Italy',
    tagline: 'A lakeside estate reborn as a quiet luxury retreat.',
    description: 'Set among cypress gardens on the shore of Lake Como, The Aldermoor pairs a restored 18th-century villa with discreet modern service — private boat transfers, a lakefront spa, and candlelit dining on the terrace.',
    rating: 4.9, heroImage: photo('hotel-room.jpg'),
    gallery: [img(205, 2, 'Lakeview+Suite'), img(205, 3, 'Garden+Terrace'), photo('hotel-lobby.jpg'), img(205, 5, 'Dining+Room')],
    amenities: ['Private lake access', 'Full-service spa', 'Michelin-recognized dining', 'Infinity pool', 'Boat transfers'],
    featured: true,
    rooms: [
      { id: 'rm-0101', name: 'Garden View Room', description: 'A serene room overlooking the cypress gardens.', pricePerNight: 420, maxGuests: 2, size: '32 m²', amenities: ['King bed', 'Garden view', 'Marble bath'], image: room(205, 11, 'Garden+Room') },
      { id: 'rm-0102', name: 'Lakeview Suite', description: 'A corner suite with uninterrupted views across Lake Como.', pricePerNight: 780, maxGuests: 3, size: '58 m²', amenities: ['Lake view', 'Private balcony', 'Soaking tub'], image: photo('hotel-room.jpg') },
      { id: 'rm-0103', name: 'Villa Residence', description: 'A two-bedroom residence with its own terrace and plunge pool.', pricePerNight: 1450, maxGuests: 5, size: '140 m²', amenities: ['Private plunge pool', 'Two bedrooms', 'Butler service'], image: room(205, 13, 'Villa+Residence') },
    ],
  },
  {
    id: 'h-02', slug: 'kindred-peaks-lodge', name: 'Kindred Peaks Lodge', location: 'Aspen', country: 'United States',
    tagline: 'Alpine warmth, framed by the Rockies.',
    description: 'A timber-and-stone lodge set against the Elk Mountains, Kindred Peaks blends ski-in/ski-out access with a wood-fired hearth lounge, a Nordic-inspired spa, and farm-to-table dining sourced from the valley below.',
    rating: 4.8, heroImage: img(15, 6, 'Kindred+Peaks'),
    gallery: [img(15, 7, 'Mountain+Suite'), img(15, 8, 'Hearth+Lounge'), img(15, 9, 'Nordic+Spa'), img(15, 10, 'Ski+Access')],
    amenities: ['Ski-in/ski-out', 'Nordic spa', 'Hearth lounge', 'Farm-to-table dining', 'Heated outdoor pool'],
    featured: true,
    rooms: [
      { id: 'rm-0201', name: 'Alpine Room', description: 'A cozy room with mountain views and a wood-burning stove.', pricePerNight: 390, maxGuests: 2, size: '30 m²', amenities: ['Mountain view', 'Wood stove', 'Heated floors'], image: room(15, 14, 'Alpine+Room') },
      { id: 'rm-0202', name: 'Summit Suite', description: 'An expansive suite with a private balcony facing the peaks.', pricePerNight: 690, maxGuests: 4, size: '62 m²', amenities: ['Private balcony', 'Soaking tub', 'Fireplace'], image: room(15, 15, 'Summit+Suite') },
    ],
  },
  {
    id: 'h-03', slug: 'marram-dune-house', name: 'Marram Dune House', location: 'Algarve', country: 'Portugal',
    tagline: 'Whitewashed minimalism above the Atlantic.',
    description: 'Perched on the cliffs of the Algarve coast, Marram Dune House is an understated retreat of whitewashed walls, linen and clifftop pools — designed for long, slow mornings and sunset dinners above the surf.',
    rating: 4.7, heroImage: img(195, 16, 'Dune+House'),
    gallery: [img(195, 17, 'Cliff+Pool'), img(195, 18, 'Ocean+Room'), img(195, 19, 'Courtyard'), img(195, 20, 'Sunset+Terrace')],
    amenities: ['Clifftop infinity pool', 'Private beach access', 'Open-air dining', 'Yoga pavilion'],
    featured: true,
    rooms: [
      { id: 'rm-0301', name: 'Courtyard Room', description: 'A quiet room opening onto a private whitewashed courtyard.', pricePerNight: 310, maxGuests: 2, size: '28 m²', amenities: ['Courtyard access', 'Outdoor shower'], image: room(195, 21, 'Courtyard+Room') },
      { id: 'rm-0302', name: 'Ocean View Suite', description: 'A suite with floor-to-ceiling views of the Atlantic.', pricePerNight: 560, maxGuests: 3, size: '48 m²', amenities: ['Ocean view', 'Private terrace', 'Rain shower'], image: room(195, 22, 'Ocean+Suite') },
    ],
  },
  {
    id: 'h-04', slug: 'nine-pines-onsen', name: 'Nine Pines Onsen', location: 'Hakone', country: 'Japan',
    tagline: 'A hot-spring ryokan among nine ancient pines.',
    description: 'Nine Pines pairs the quiet discipline of a traditional ryokan with private onsen suites, kaiseki dining, and gardens shaped over three centuries — a short train ride from Tokyo, a world away in pace.',
    rating: 4.9, heroImage: img(150, 23, 'Nine+Pines'),
    gallery: [img(150, 24, 'Onsen+Suite'), img(150, 25, 'Garden+Path'), img(150, 26, 'Kaiseki+Dining'), img(150, 27, 'Tatami+Room')],
    amenities: ['Private onsen suites', 'Kaiseki dining', 'Centuries-old gardens', 'Tea ceremony room'],
    featured: false,
    rooms: [
      { id: 'rm-0401', name: 'Tatami Room', description: 'A traditional tatami room with a shared onsen terrace.', pricePerNight: 340, maxGuests: 2, size: '26 m²', amenities: ['Tatami flooring', 'Futon bedding', 'Garden view'], image: room(150, 28, 'Tatami+Room') },
      { id: 'rm-0402', name: 'Private Onsen Suite', description: 'A suite with its own private open-air hot-spring bath.', pricePerNight: 720, maxGuests: 2, size: '52 m²', amenities: ['Private onsen', 'Kaiseki in-room dining', 'Garden terrace'], image: room(150, 29, 'Private+Onsen') },
    ],
  },
  {
    id: 'h-05', slug: 'palmetto-reef-resort', name: 'Palmetto Reef Resort', location: 'Nassau', country: 'Bahamas',
    tagline: 'Barefoot luxury on a private cay.',
    description: 'Accessible only by boat, Palmetto Reef sits on its own cay ringed by reef and turquoise shallows — overwater bungalows, a dive center, and a kitchen built around the day\'s catch.',
    rating: 4.6, heroImage: img(185, 30, 'Palmetto+Reef'),
    gallery: [img(185, 31, 'Overwater+Bungalow'), img(185, 32, 'Reef+Dive'), img(185, 33, 'Beach+Bar'), img(185, 34, 'Sunset+Dock')],
    amenities: ['Overwater bungalows', 'Private dive center', 'Reef snorkeling', 'Boat-only access'],
    featured: false,
    rooms: [
      { id: 'rm-0501', name: 'Beachfront Bungalow', description: 'A bungalow steps from the shallows, with an outdoor rain shower.', pricePerNight: 450, maxGuests: 2, size: '34 m²', amenities: ['Beachfront', 'Outdoor shower', 'Hammock deck'], image: room(185, 35, 'Beachfront') },
      { id: 'rm-0502', name: 'Overwater Bungalow', description: 'A bungalow suspended over the reef with a glass floor panel.', pricePerNight: 890, maxGuests: 2, size: '46 m²', amenities: ['Overwater', 'Glass floor panel', 'Private ladder to the sea'], image: room(185, 36, 'Overwater') },
    ],
  },
];

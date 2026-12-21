import type { Hotel } from '@/demos/hospitality/types';

const u = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
const photo = (name: string) => `${BASE}/photos/${name}`;

export const HOTELS: Hotel[] = [
  {
    id: 'h-01', slug: 'the-aldermoor', name: 'The Aldermoor', location: 'Lake Como', country: 'Italy',
    tagline: 'A lakeside estate reborn as a quiet luxury retreat.',
    description: 'Set among cypress gardens on the shore of Lake Como, The Aldermoor pairs a restored 18th-century villa with discreet modern service — private boat transfers, a lakefront spa, and candlelit dining on the terrace.',
    rating: 4.9, heroImage: photo('hotel-room.jpg'),
    gallery: [u('1618773928121-c32242e63f39'), u('1629140727571-9b5c6f6267b4'), photo('hotel-lobby.jpg'), u('1631049552057-403cdb8f0658')],
    amenities: ['Private lake access', 'Full-service spa', 'Michelin-recognized dining', 'Infinity pool', 'Boat transfers'],
    featured: true,
    rooms: [
      { id: 'rm-0101', name: 'Garden View Room', description: 'A serene room overlooking the cypress gardens.', pricePerNight: 420, maxGuests: 2, size: '32 m²', amenities: ['King bed', 'Garden view', 'Marble bath'], image: u('1666813721996-42956e40788e', 700) },
      { id: 'rm-0102', name: 'Lakeview Suite', description: 'A corner suite with uninterrupted views across Lake Como.', pricePerNight: 780, maxGuests: 3, size: '58 m²', amenities: ['Lake view', 'Private balcony', 'Soaking tub'], image: photo('hotel-room.jpg') },
      { id: 'rm-0103', name: 'Villa Residence', description: 'A two-bedroom residence with its own terrace and plunge pool.', pricePerNight: 1450, maxGuests: 5, size: '140 m²', amenities: ['Private plunge pool', 'Two bedrooms', 'Butler service'], image: u('1731336478850-6bce7235e320', 700) },
    ],
  },
  {
    id: 'h-02', slug: 'kindred-peaks-lodge', name: 'Kindred Peaks Lodge', location: 'Aspen', country: 'United States',
    tagline: 'Alpine warmth, framed by the Rockies.',
    description: 'A timber-and-stone lodge set against the Elk Mountains, Kindred Peaks blends ski-in/ski-out access with a wood-fired hearth lounge, a Nordic-inspired spa, and farm-to-table dining sourced from the valley below.',
    rating: 4.8, heroImage: u('1590675560125-0d832b9d719e'),
    gallery: [u('1610392734074-02f696fd30a8'), u('1698927100805-2a32718a7e05'), u('1771775529138-a7a20ba7e032'), u('1572177215152-32f247303126')],
    amenities: ['Ski-in/ski-out', 'Nordic spa', 'Hearth lounge', 'Farm-to-table dining', 'Heated outdoor pool'],
    featured: true,
    rooms: [
      { id: 'rm-0201', name: 'Alpine Room', description: 'A cozy room with mountain views and a wood-burning stove.', pricePerNight: 390, maxGuests: 2, size: '30 m²', amenities: ['Mountain view', 'Wood stove', 'Heated floors'], image: u('1743410976099-6114097db9ba', 700) },
      { id: 'rm-0202', name: 'Summit Suite', description: 'An expansive suite with a private balcony facing the peaks.', pricePerNight: 690, maxGuests: 4, size: '62 m²', amenities: ['Private balcony', 'Soaking tub', 'Fireplace'], image: u('1647792855184-af42f1720b91', 700) },
    ],
  },
  {
    id: 'h-03', slug: 'marram-dune-house', name: 'Marram Dune House', location: 'Algarve', country: 'Portugal',
    tagline: 'Whitewashed minimalism above the Atlantic.',
    description: 'Perched on the cliffs of the Algarve coast, Marram Dune House is an understated retreat of whitewashed walls, linen and clifftop pools — designed for long, slow mornings and sunset dinners above the surf.',
    rating: 4.7, heroImage: u('1610641818989-c2051b5e2cfd'),
    gallery: [u('1623718649591-311775a30c43'), u('1549294413-26f195200c16'), u('1563911302283-d2bc129e7570'), u('1581859814481-bfd944e3122f')],
    amenities: ['Clifftop infinity pool', 'Private beach access', 'Open-air dining', 'Yoga pavilion'],
    featured: true,
    rooms: [
      { id: 'rm-0301', name: 'Courtyard Room', description: 'A quiet room opening onto a private whitewashed courtyard.', pricePerNight: 310, maxGuests: 2, size: '28 m²', amenities: ['Courtyard access', 'Outdoor shower'], image: u('1596178060810-72f53ce9a65c', 700) },
      { id: 'rm-0302', name: 'Ocean View Suite', description: 'A suite with floor-to-ceiling views of the Atlantic.', pricePerNight: 560, maxGuests: 3, size: '48 m²', amenities: ['Ocean view', 'Private terrace', 'Rain shower'], image: u('1583037189850-141c05a37dd2', 700) },
    ],
  },
  {
    id: 'h-04', slug: 'nine-pines-onsen', name: 'Nine Pines Onsen', location: 'Hakone', country: 'Japan',
    tagline: 'A hot-spring ryokan among nine ancient pines.',
    description: 'Nine Pines pairs the quiet discipline of a traditional ryokan with private onsen suites, kaiseki dining, and gardens shaped over three centuries — a short train ride from Tokyo, a world away in pace.',
    rating: 4.9, heroImage: u('1646974400439-321c4a9240b9'),
    gallery: [u('1668260592478-a6513b0a690e'), u('1552858725-693709cc17c7'), u('1606046604972-77cc76aee944'), u('1666813721996-42956e40788e')],
    amenities: ['Private onsen suites', 'Kaiseki dining', 'Centuries-old gardens', 'Tea ceremony room'],
    featured: false,
    rooms: [
      { id: 'rm-0401', name: 'Tatami Room', description: 'A traditional tatami room with a shared onsen terrace.', pricePerNight: 340, maxGuests: 2, size: '26 m²', amenities: ['Tatami flooring', 'Futon bedding', 'Garden view'], image: u('1618773928121-c32242e63f39', 700) },
      { id: 'rm-0402', name: 'Private Onsen Suite', description: 'A suite with its own private open-air hot-spring bath.', pricePerNight: 720, maxGuests: 2, size: '52 m²', amenities: ['Private onsen', 'Kaiseki in-room dining', 'Garden terrace'], image: u('1629140727571-9b5c6f6267b4', 700) },
    ],
  },
  {
    id: 'h-05', slug: 'palmetto-reef-resort', name: 'Palmetto Reef Resort', location: 'Nassau', country: 'Bahamas',
    tagline: 'Barefoot luxury on a private cay.',
    description: 'Accessible only by boat, Palmetto Reef sits on its own cay ringed by reef and turquoise shallows — overwater bungalows, a dive center, and a kitchen built around the day\'s catch.',
    rating: 4.6, heroImage: u('1549294413-26f195200c16'),
    gallery: [u('1563911302283-d2bc129e7570'), u('1581859814481-bfd944e3122f'), u('1596178060810-72f53ce9a65c'), u('1583037189850-141c05a37dd2')],
    amenities: ['Overwater bungalows', 'Private dive center', 'Reef snorkeling', 'Boat-only access'],
    featured: false,
    rooms: [
      { id: 'rm-0501', name: 'Beachfront Bungalow', description: 'A bungalow steps from the shallows, with an outdoor rain shower.', pricePerNight: 450, maxGuests: 2, size: '34 m²', amenities: ['Beachfront', 'Outdoor shower', 'Hammock deck'], image: u('1610641818989-c2051b5e2cfd', 700) },
      { id: 'rm-0502', name: 'Overwater Bungalow', description: 'A bungalow suspended over the reef with a glass floor panel.', pricePerNight: 890, maxGuests: 2, size: '46 m²', amenities: ['Overwater', 'Glass floor panel', 'Private ladder to the sea'], image: u('1623718649591-311775a30c43', 700) },
    ],
  },
];

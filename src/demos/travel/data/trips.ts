import type { Trip } from '@/demos/travel/types';

function img(hue: number, n: number, label: string, w = 900, h = 600) {
  return `https://placehold.co/${w}x${h}/hsl(${hue},45%,22%)/e8dcc3?text=${encodeURIComponent(label)}+${n}`;
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
const photo = (name: string) => `${BASE}/photos/${name}`;

export const CONTINENTS = ['Africa', 'South America', 'Asia', 'Europe', 'Oceania'];

export const TRIPS: Trip[] = [
  {
    id: 't-01', slug: 'serengeti-migration-safari', name: 'Serengeti Migration Safari', region: 'Tanzania', continent: 'Africa',
    durationDays: 9, pricePerPerson: 4200, difficulty: 'Easy',
    tagline: 'Follow the great migration across the endless plains.',
    description: 'Track over a million wildebeest and zebra across the Serengeti\'s open grasslands, staying in tented camps run by local guides who have worked this land for generations.',
    heroImage: img(28, 1, 'Serengeti'), gallery: [img(28, 2, 'Migration'), img(28, 3, 'Camp'), img(28, 4, 'Big+Five'), img(28, 5, 'Sunset+Drive')],
    highlights: ['Great migration river crossings', 'Ngorongoro Crater game drive', 'Maasai village visit', 'Hot air balloon safari (optional)'],
    itinerary: [
      { day: 1, title: 'Arrive Arusha', description: 'Arrive and transfer to a lodge at the foot of Mount Meru for an acclimatization night.' },
      { day: 2, title: 'Into the Serengeti', description: 'Fly to the central Serengeti and begin game drives toward the migration herds.' },
      { day: 3, title: 'Migration tracking', description: 'Full day following the herds, with a packed lunch out on the plains.' },
      { day: 4, title: 'Ngorongoro Crater', description: 'Descend into the crater floor for a day among lion, rhino and flamingo.' },
      { day: 5, title: 'Maasai village', description: 'Visit a local Maasai community and learn about traditional pastoral life.' },
    ],
    featured: true,
  },
  {
    id: 't-02', slug: 'patagonia-trekking-circuit', name: 'Patagonia Trekking Circuit', region: 'Chile & Argentina', continent: 'South America',
    durationDays: 12, pricePerPerson: 3600, difficulty: 'Challenging',
    tagline: 'Granite spires, glaciers, and the wildest trails on earth.',
    description: 'A full traverse of the Torres del Paine and El Chaltén trekking circuits, crossing between Chile and Argentina through some of the most dramatic landscape in the Southern Hemisphere.',
    heroImage: photo('dolomites-peaks.jpg'), gallery: [photo('mountain-sunset.jpg'), img(205, 8, 'Glacier'), img(205, 9, 'Trail'), img(205, 10, 'Refugio')],
    highlights: ['Torres del Paine W-trek', 'Perito Moreno glacier trek', 'Fitz Roy base camp', 'Border crossing by boat'],
    itinerary: [
      { day: 1, title: 'Arrive Puerto Natales', description: 'Gear check and briefing ahead of the trek.' },
      { day: 2, title: 'Torres del Paine entry', description: 'Begin the W-trek with a hike to the base of the granite towers.' },
      { day: 3, title: 'French Valley', description: 'Trek through the French Valley beneath hanging glaciers.' },
      { day: 4, title: 'Grey Glacier', description: 'Hike to the shores of Grey Lake with icebergs calving offshore.' },
      { day: 5, title: 'Cross into Argentina', description: 'Travel by boat and road to El Chaltén for the second half of the circuit.' },
    ],
    featured: true,
  },
  {
    id: 't-03', slug: 'himalayan-monastery-trail', name: 'Himalayan Monastery Trail', region: 'Bhutan', continent: 'Asia',
    durationDays: 10, pricePerPerson: 3900, difficulty: 'Moderate',
    tagline: 'A slow walk through the last Buddhist kingdom.',
    description: 'Trek between centuries-old monasteries clinging to cliffsides in the Paro and Haa valleys, guided by local monks and mountain guides along trails few outside visitors ever walk.',
    heroImage: img(150, 11, 'Bhutan'), gallery: [img(150, 12, 'Monastery'), img(150, 13, 'Prayer+Flags'), img(150, 14, 'Valley'), img(150, 15, 'Tigers+Nest')],
    highlights: ['Tiger\'s Nest Monastery hike', 'Haa Valley homestay', 'Traditional archery demonstration', 'Punakha Dzong visit'],
    itinerary: [
      { day: 1, title: 'Arrive Paro', description: 'Land in Paro and transfer to Thimphu, the capital.' },
      { day: 2, title: 'Thimphu exploration', description: 'Visit the memorial chorten and the Buddha Dordenma statue.' },
      { day: 3, title: 'Punakha Dzong', description: 'Drive over the Dochula Pass to the stunning Punakha Dzong fortress.' },
      { day: 4, title: 'Haa Valley trek', description: 'Begin a two-day trek into the remote Haa Valley.' },
      { day: 5, title: 'Tiger\'s Nest', description: 'Hike to the iconic cliffside Paro Taktsang monastery.' },
    ],
    featured: true,
  },
  {
    id: 't-04', slug: 'dalmatian-coast-sailing', name: 'Dalmatian Coast Sailing', region: 'Croatia', continent: 'Europe',
    durationDays: 8, pricePerPerson: 2800, difficulty: 'Easy',
    tagline: 'Island-hop the Adriatic by private sailboat.',
    description: 'Sail between the limestone islands of the Dalmatian coast, anchoring in hidden coves and walled medieval towns, with a skipper and local guide aboard throughout.',
    heroImage: img(195, 16, 'Dalmatian+Coast'), gallery: [img(195, 17, 'Hvar'), img(195, 18, 'Sailboat'), img(195, 19, 'Old+Town'), img(195, 20, 'Cove')],
    highlights: ['Hvar old town', 'Blue Cave at Biševo', 'Dubrovnik city walls', 'Private cove swimming stops'],
    itinerary: [
      { day: 1, title: 'Board in Split', description: 'Board the sailboat and settle in before departing for the islands.' },
      { day: 2, title: 'Hvar', description: 'Sail to Hvar and explore its old town and fortress.' },
      { day: 3, title: 'Blue Cave', description: 'Visit the Blue Cave at Biševo, weather permitting.' },
      { day: 4, title: 'Korčula', description: 'Walk the walled town said to be the birthplace of Marco Polo.' },
    ],
    featured: false,
  },
  {
    id: 't-05', slug: 'great-ocean-road-explorer', name: 'Great Ocean Road Explorer', region: 'Australia', continent: 'Oceania',
    durationDays: 7, pricePerPerson: 2400, difficulty: 'Easy',
    tagline: 'Coastal cliffs, rainforest, and the Twelve Apostles.',
    description: 'Drive one of the world\'s great coastal roads from Melbourne to Adelaide, with stops in temperate rainforest, koala sanctuaries, and the limestone stacks of Port Campbell.',
    heroImage: img(15, 21, 'Great+Ocean+Road'), gallery: [img(15, 22, 'Twelve+Apostles'), img(15, 23, 'Rainforest'), img(15, 24, 'Koala'), img(15, 25, 'Coastline')],
    highlights: ['Twelve Apostles at sunrise', 'Great Otway rainforest walk', 'Koala spotting at Kennett River', 'Loch Ard Gorge'],
    itinerary: [
      { day: 1, title: 'Depart Melbourne', description: 'Drive the coast road toward Lorne, stopping at surf beaches along the way.' },
      { day: 2, title: 'Great Otway National Park', description: 'Walk through temperate rainforest to waterfalls and lighthouse views.' },
      { day: 3, title: 'Twelve Apostles', description: 'Arrive at Port Campbell for sunrise over the limestone stacks.' },
    ],
    featured: false,
  },
];

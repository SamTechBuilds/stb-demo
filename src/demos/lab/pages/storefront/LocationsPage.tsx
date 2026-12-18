import { MapPin, Clock } from 'lucide-react';
import { LOCATIONS } from '@/demos/lab/data';
import { LC } from '@/demos/lab/layouts/StorefrontLayout';

export function LocationsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-2xl font-bold mb-2">Collection Centers</h1>
      <p className="opacity-60 mb-10">Walk in or book ahead at any of our three fictional demo locations.</p>
      <div className="grid sm:grid-cols-3 gap-px" style={{ backgroundColor: LC.line }}>
        {LOCATIONS.map((l) => (
          <div key={l.id} className="bg-white p-6">
            <MapPin className="w-5 h-5 mb-3" style={{ color: LC.blue }} />
            <p className="font-semibold mb-1">{l.name}</p>
            <p className="text-sm opacity-60 mb-1">{l.address}</p>
            <p className="text-sm opacity-60 mb-3">{l.city}</p>
            <p className="text-xs flex items-center gap-1.5 opacity-70"><Clock className="w-3.5 h-3.5" /> {l.hours}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

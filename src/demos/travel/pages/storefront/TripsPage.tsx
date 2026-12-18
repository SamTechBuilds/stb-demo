import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import { useStore } from '@/demos/travel/hooks/useStore';
import { CONTINENTS } from '@/demos/travel/data';
import { TM, playfair } from '@/demos/travel/layouts/StorefrontLayout';

export function TripsPage() {
  const { trips } = useStore();
  const [continent, setContinent] = useState<string | null>(null);
  const filtered = continent ? trips.filter((t) => t.continent === continent) : trips;

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-16">
      <h1 className="text-4xl mb-8" style={playfair}>All Trips</h1>
      <div className="flex flex-wrap gap-2 mb-10">
        <button onClick={() => setContinent(null)} className="px-4 py-2 rounded-full text-sm border" style={continent === null ? { backgroundColor: TM.ink, color: '#fff', borderColor: TM.ink } : { borderColor: TM.line }}>All regions</button>
        {CONTINENTS.map((c) => (
          <button key={c} onClick={() => setContinent(c)} className="px-4 py-2 rounded-full text-sm border" style={continent === c ? { backgroundColor: TM.ink, color: '#fff', borderColor: TM.ink } : { borderColor: TM.line }}>{c}</button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-10">
        {filtered.map((t) => (
          <Link key={t.id} to={`/travel/trip/${t.slug}`} className="group block">
            <div className="overflow-hidden rounded-2xl mb-4">
              <img src={t.heroImage} alt={t.name} className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <p className="text-xs uppercase tracking-wider opacity-60 mb-1">{t.region}</p>
            <p className="text-2xl" style={playfair}>{t.name}</p>
            <p className="opacity-70 text-sm mt-1">{t.tagline}</p>
            <div className="flex items-center gap-1 text-sm mt-2 opacity-70"><Clock className="w-3.5 h-3.5" /> {t.durationDays} days · {t.difficulty} · from ${t.pricePerPerson.toLocaleString()}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

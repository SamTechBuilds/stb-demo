import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { useStore } from '@/demos/hospitality/hooks/useStore';
import { STY, fraunces } from '@/demos/hospitality/layouts/StorefrontLayout';

export function HotelsPage() {
  const { hotels } = useStore();
  const countries = useMemo(() => Array.from(new Set(hotels.map((h) => h.country))), [hotels]);
  const [country, setCountry] = useState<string | null>(null);
  const filtered = country ? hotels.filter((h) => h.country === country) : hotels;

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-16">
      <h1 className="text-4xl mb-8" style={fraunces}>Our Hotels</h1>
      <div className="flex flex-wrap gap-2 mb-10">
        <button onClick={() => setCountry(null)} className="px-4 py-2 rounded-full text-sm border" style={country === null ? { backgroundColor: STY.ink, color: '#fff', borderColor: STY.ink } : { borderColor: STY.line }}>All destinations</button>
        {countries.map((c) => (
          <button key={c} onClick={() => setCountry(c)} className="px-4 py-2 rounded-full text-sm border" style={country === c ? { backgroundColor: STY.ink, color: '#fff', borderColor: STY.ink } : { borderColor: STY.line }}>{c}</button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-10">
        {filtered.map((h) => (
          <Link key={h.id} to={`/hospitality/hotel/${h.slug}`} className="group block">
            <div className="overflow-hidden rounded-2xl mb-4">
              <img src={h.heroImage} alt={h.name} className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <p className="text-xs uppercase tracking-wider opacity-60 mb-1">{h.location}, {h.country}</p>
            <p className="text-2xl" style={fraunces}>{h.name}</p>
            <p className="opacity-70 text-sm mt-1">{h.tagline}</p>
            <div className="flex items-center gap-1 text-sm mt-2"><Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {h.rating} · from ${h.rooms[0]?.pricePerNight}/night</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

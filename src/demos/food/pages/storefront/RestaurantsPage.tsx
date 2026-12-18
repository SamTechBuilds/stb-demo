import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock } from 'lucide-react';
import { useStore } from '@/demos/food/hooks/useStore';
import { CUISINES } from '@/demos/food/data';
import { FO } from '@/demos/food/layouts/StorefrontLayout';

export function RestaurantsPage() {
  const { restaurants } = useStore();
  const [cuisine, setCuisine] = useState<string | null>(null);

  const filtered = useMemo(() => (cuisine ? restaurants.filter((r) => r.cuisine === cuisine) : restaurants), [restaurants, cuisine]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-extrabold mb-6">Restaurants near you</h1>
      <div className="flex flex-wrap gap-2 mb-8">
        <button onClick={() => setCuisine(null)} className="px-4 py-2 rounded-full text-sm font-semibold border" style={cuisine === null ? { backgroundColor: FO.red, color: '#fff', borderColor: FO.red } : { borderColor: FO.line }}>All</button>
        {CUISINES.map((c) => (
          <button key={c} onClick={() => setCuisine(c)} className="px-4 py-2 rounded-full text-sm font-semibold border" style={cuisine === c ? { backgroundColor: FO.red, color: '#fff', borderColor: FO.red } : { borderColor: FO.line }}>{c}</button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((r) => (
          <Link key={r.id} to={`/food/restaurant/${r.slug}`} className="rounded-3xl overflow-hidden border bg-white hover:shadow-xl transition-shadow" style={{ borderColor: FO.line }}>
            <img src={r.image} alt={r.name} className="w-full h-44 object-cover" />
            <div className="p-4">
              <p className="font-bold">{r.name}</p>
              <p className="text-xs opacity-60 mb-2">{r.cuisine} · Min ₹{r.minOrder}</p>
              <div className="flex items-center gap-3 text-xs font-semibold">
                <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {r.rating}</span>
                <span className="flex items-center gap-1 opacity-60"><Clock className="w-3.5 h-3.5" /> {r.deliveryTime}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

import { useSearchParams, Link } from 'react-router-dom';
import { Bed, Bath, Ruler } from 'lucide-react';
import { CITIES, TYPES, PROPERTIES } from '@/demos/real-estate/data';
import { formatCurrency } from '@/shared/utils/format';
import { PH, dmSerif } from '@/demos/real-estate/layouts/StorefrontLayout';

const STATUS_LABEL: Record<string, string> = { 'for-sale': 'For Sale', 'for-rent': 'For Rent', sold: 'Sold', pending: 'Pending' };

export function ListingsPage() {
  const [params, setParams] = useSearchParams();
  const city = params.get('city') ?? '';
  const type = params.get('type') ?? '';
  const filtered = PROPERTIES.filter((p) => (!city || p.city === city) && (!type || p.type === type));

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next);
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6">
      <h1 className="text-3xl mb-8" style={dmSerif}>All Listings</h1>
      <div className="flex flex-wrap gap-2 mb-10">
        <button onClick={() => setParam('city', '')} className="text-xs uppercase tracking-wide px-4 py-1.5" style={!city ? { backgroundColor: PH.bronze, color: PH.ink } : { border: `1px solid ${PH.line}` }}>All Cities</button>
        {CITIES.map((c) => (
          <button key={c} onClick={() => setParam('city', c)} className="text-xs uppercase tracking-wide px-4 py-1.5" style={city === c ? { backgroundColor: PH.bronze, color: PH.ink } : { border: `1px solid ${PH.line}` }}>{c}</button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 mb-12">
        {TYPES.map((t) => (
          <button key={t} onClick={() => setParam('type', type === t ? '' : t)} className="text-xs px-3 py-1 rounded-full" style={type === t ? { border: `1px solid ${PH.bronze}`, color: PH.bronze } : { border: `1px solid ${PH.line}`, opacity: 0.7 }}>{t}</button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((p) => (
          <Link key={p.id} to={`/real-estate/property/${p.slug}`} className="group">
            <div className="aspect-[4/5] overflow-hidden mb-4 relative">
              <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <span className="absolute top-3 left-3 text-[10px] uppercase tracking-wide px-2 py-1" style={{ backgroundColor: PH.ink, color: PH.cream }}>{STATUS_LABEL[p.status]}</span>
            </div>
            <p className="text-xs uppercase tracking-wide mb-1 opacity-60">{p.city}</p>
            <p className="text-xl mb-1" style={dmSerif}>{p.title}</p>
            <p className="text-sm mb-3" style={{ color: PH.bronze }}>{formatCurrency(p.price)}{p.status === 'for-rent' ? ' /mo' : ''}</p>
            <div className="flex gap-4 text-xs opacity-60">
              <span className="flex items-center gap-1"><Bed className="w-3.5 h-3.5" /> {p.beds}</span>
              <span className="flex items-center gap-1"><Bath className="w-3.5 h-3.5" /> {p.baths}</span>
              <span className="flex items-center gap-1"><Ruler className="w-3.5 h-3.5" /> {p.sqft.toLocaleString()} sqft</span>
            </div>
          </Link>
        ))}
      </div>
      {filtered.length === 0 && <p className="opacity-60 text-center py-12">No listings match these filters.</p>}
    </div>
  );
}

import { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useStore } from '@/demos/retail/hooks/useStore';
import { CATEGORIES, BRANDS } from '@/demos/retail/data';
import { formatCurrency } from '@/shared/utils/format';
import { RS } from '@/demos/retail/layouts/StorefrontLayout';

export function ShopPage() {
  const { products, toggleWishlist, isWishlisted } = useStore();
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? '';
  const brand = params.get('brand') ?? '';

  const filtered = useMemo(() => products.filter((p) => (!category || p.category === category) && (!brand || p.brand === brand)), [products, category, brand]);

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Shop All</h1>
      <div className="flex flex-wrap gap-2 mb-8">
        <button onClick={() => setParam('category', '')} className={`text-xs uppercase tracking-wide px-3 py-1.5 rounded-full border ${!category ? 'bg-black text-white border-black' : 'border-stone-300'}`}>All</button>
        {CATEGORIES.map((c) => (
          <button key={c} onClick={() => setParam('category', c)} className={`text-xs uppercase tracking-wide px-3 py-1.5 rounded-full border ${category === c ? 'bg-black text-white border-black' : 'border-stone-300'}`}>{c}</button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 mb-10">
        {BRANDS.map((b) => (
          <button key={b} onClick={() => setParam('brand', brand === b ? '' : b)} className={`text-xs px-3 py-1 rounded-full border ${brand === b ? 'border-black' : 'border-stone-200 opacity-60'}`}>{b}</button>
        ))}
      </div>

      <p className="text-sm opacity-60 mb-4">{filtered.length} items</p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
        {filtered.map((p) => (
          <div key={p.id} className="group relative">
            <button onClick={() => toggleWishlist(p.id)} className="absolute top-3 right-3 z-10 bg-white/90 rounded-full p-1.5">
              <Heart className="w-4 h-4" fill={isWishlisted(p.id) ? RS.accent : 'none'} color={isWishlisted(p.id) ? RS.accent : '#191714'} />
            </button>
            <Link to={`/retail/product/${p.slug}`}>
              <div className="aspect-[4/5] overflow-hidden bg-stone-100 mb-3 relative">
                <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                {p.status === 'sold-out' && <span className="absolute inset-x-0 bottom-0 bg-black/80 text-white text-[10px] uppercase tracking-wide text-center py-1.5">Sold Out</span>}
              </div>
              <p className="text-xs uppercase tracking-wide opacity-50">{p.brand}</p>
              <p className="text-sm mt-0.5">{p.name}</p>
              <p className="text-sm mt-1">{formatCurrency(p.price)}</p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

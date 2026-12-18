import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useStore } from '@/demos/real-estate/hooks/useStore';
import { formatCurrency } from '@/shared/utils/format';
import { PH, dmSerif } from '@/demos/real-estate/layouts/StorefrontLayout';

export function FavoritesPage() {
  const { properties, favorites, toggleFavorite } = useStore();
  const items = properties.filter((p) => favorites.includes(p.id));

  if (items.length === 0) {
    return (
      <div className="pt-28 max-w-md mx-auto px-4 py-24 text-center">
        <Heart className="w-10 h-10 mx-auto mb-4 opacity-30" />
        <p className="opacity-60 mb-4">You haven't saved any properties yet.</p>
        <Link to="/real-estate/listings" className="inline-block px-6 py-3 text-xs uppercase tracking-wide font-semibold" style={{ backgroundColor: PH.bronze, color: PH.ink }}>Browse Listings</Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6">
      <h1 className="text-3xl mb-10" style={dmSerif}>Your Favorites</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((p) => (
          <div key={p.id} className="group relative">
            <button onClick={() => toggleFavorite(p.id)} className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(21,19,15,0.7)' }}><Heart className="w-4 h-4" fill={PH.bronze} color={PH.bronze} /></button>
            <Link to={`/real-estate/property/${p.slug}`}>
              <div className="aspect-[4/5] overflow-hidden mb-4"><img src={p.images[0]} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" /></div>
              <p className="text-xs uppercase tracking-wide mb-1 opacity-60">{p.city}</p>
              <p className="text-xl mb-1" style={dmSerif}>{p.title}</p>
              <p className="text-sm" style={{ color: PH.bronze }}>{formatCurrency(p.price)}</p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

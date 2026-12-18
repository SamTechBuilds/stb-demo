import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useStore } from '@/demos/retail/hooks/useStore';
import { formatCurrency } from '@/shared/utils/format';
import { RS, serif } from '@/demos/retail/layouts/StorefrontLayout';

export function WishlistPage() {
  const { products, wishlist, toggleWishlist } = useStore();
  const items = products.filter((p) => wishlist.includes(p.id));

  if (items.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <Heart className="w-10 h-10 mx-auto mb-4 opacity-30" />
        <p className="opacity-60 mb-4">Your wishlist is empty.</p>
        <Link to="/retail/shop" className="inline-block px-6 py-3 text-sm uppercase tracking-wide text-white" style={{ backgroundColor: RS.ink }}>Browse the Shop</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl mb-8" style={serif}>Your Wishlist</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
        {items.map((p) => (
          <div key={p.id} className="group relative">
            <button onClick={() => toggleWishlist(p.id)} className="absolute top-3 right-3 z-10 bg-white/90 rounded-full p-1.5"><Heart className="w-4 h-4" fill={RS.accent} color={RS.accent} /></button>
            <Link to={`/retail/product/${p.slug}`}>
              <div className="aspect-[4/5] overflow-hidden bg-stone-100 mb-3"><img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /></div>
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

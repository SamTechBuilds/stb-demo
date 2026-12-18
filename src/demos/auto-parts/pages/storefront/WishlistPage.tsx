import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useStore } from '@/demos/auto-parts/hooks/useStore';
import { ProductCard } from './HomePage';

export function WishlistPage() {
  const { products, wishlist } = useStore();
  const items = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="container-app py-8">
      <div className="mb-8">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-navy-900 mb-1">
          My Wishlist
        </h1>
        <p className="text-navy-500 text-sm">
          {items.length} saved product{items.length !== 1 ? 's' : ''}
        </p>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <Heart className="w-12 h-12 text-navy-300 mx-auto mb-4" />
          <h2 className="font-semibold text-navy-900 mb-1">Your wishlist is empty</h2>
          <p className="text-sm text-navy-500 mb-6">
            Tap the heart icon on any product to save it here for later.
          </p>
          <Link
            to="/auto-parts/catalogue"
            className="inline-flex items-center justify-center font-medium rounded-lg transition-colors px-4 py-2 text-sm bg-accent-500 text-white hover:bg-accent-600"
          >
            Browse Catalogue
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

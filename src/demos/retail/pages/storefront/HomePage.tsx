import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useStore } from '@/demos/retail/hooks/useStore';
import { CATEGORIES } from '@/demos/retail/data';
import { formatCurrency } from '@/shared/utils/format';
import { RS, serif } from '@/demos/retail/layouts/StorefrontLayout';

export function HomePage() {
  const { products } = useStore();
  const featured = products.filter((p) => p.featured);
  const hero = featured[0];

  return (
    <div>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-16 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] mb-4" style={{ color: RS.gold }}>New Season Edit</p>
          <h1 className="text-5xl sm:text-6xl leading-[1.05] mb-6" style={serif}>Dressed for the in-between seasons.</h1>
          <p className="opacity-70 max-w-md mb-8">A considered edit of outerwear, essentials and accessories — built to move between seasons without trying too hard.</p>
          <Link to="/retail/shop" className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.15em] border-b-2 pb-1" style={{ borderColor: RS.ink }}>
            Shop the Edit <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <Link to={hero ? `/retail/product/${hero.slug}` : '/retail/shop'} className="block aspect-[4/5] rounded-sm overflow-hidden bg-stone-100">
          {hero && <img src={hero.images[0]} alt={hero.name} className="w-full h-full object-cover" />}
        </Link>
      </section>

      <section className="border-y" style={{ borderColor: RS.line }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-2 sm:grid-cols-5 gap-4">
          {CATEGORIES.map((c) => (
            <Link key={c} to={`/retail/shop?category=${encodeURIComponent(c)}`} className="text-center py-6 border border-transparent hover:border-stone-300 transition-colors rounded-sm">
              <p className="text-sm uppercase tracking-[0.1em]">{c}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-2xl" style={serif}>Featured Pieces</h2>
          <Link to="/retail/shop" className="text-xs uppercase tracking-[0.15em] opacity-70 hover:opacity-100">View All →</Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
          {featured.slice(0, 8).map((p) => (
            <Link key={p.id} to={`/retail/product/${p.slug}`} className="group">
              <div className="aspect-[4/5] overflow-hidden bg-stone-100 mb-3 relative">
                <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                {p.isNew && <span className="absolute top-3 left-3 text-[10px] uppercase tracking-wide bg-white px-2 py-1">New</span>}
              </div>
              <p className="text-xs uppercase tracking-wide opacity-50">{p.brand}</p>
              <p className="text-sm mt-0.5">{p.name}</p>
              <p className="text-sm mt-1 flex items-center gap-2">
                {formatCurrency(p.price)}
                {p.compareAtPrice && <span className="line-through opacity-40 text-xs">{formatCurrency(p.compareAtPrice)}</span>}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

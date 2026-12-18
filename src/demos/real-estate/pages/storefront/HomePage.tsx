import { Link } from 'react-router-dom';
import { ArrowDown } from 'lucide-react';
import { PROPERTIES } from '@/demos/real-estate/data';
import { formatCurrency } from '@/shared/utils/format';
import { PH, dmSerif } from '@/demos/real-estate/layouts/StorefrontLayout';

export function HomePage() {
  const hero = PROPERTIES[0];
  const featured = PROPERTIES.filter((p) => p.featured);

  return (
    <div>
      <section className="relative h-screen flex items-end">
        <img src={hero.images[0]} alt={hero.title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(0deg, ${PH.ink} 5%, transparent 55%)` }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pb-20 w-full">
          <p className="text-xs uppercase tracking-[0.3em] mb-5" style={{ color: PH.bronze }}>Exceptional Properties</p>
          <h1 className="text-5xl sm:text-7xl leading-[1.05] mb-6 max-w-2xl" style={dmSerif}>Spaces worth coming home to.</h1>
          <Link to="/real-estate/listings" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] border-b pb-1" style={{ borderColor: PH.cream }}>View All Listings</Link>
        </div>
        <ArrowDown className="absolute bottom-8 right-8 w-5 h-5 opacity-60 animate-bounce" />
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <h2 className="text-3xl mb-10" style={dmSerif}>Featured Listings</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featured.map((p) => (
            <Link key={p.id} to={`/real-estate/property/${p.slug}`} className="group">
              <div className="aspect-[4/5] overflow-hidden mb-4"><img src={p.images[0]} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" /></div>
              <p className="text-xs uppercase tracking-wide mb-1 opacity-60">{p.city}</p>
              <p className="text-xl mb-1" style={dmSerif}>{p.title}</p>
              <p className="text-sm" style={{ color: PH.bronze }}>{formatCurrency(p.price)}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

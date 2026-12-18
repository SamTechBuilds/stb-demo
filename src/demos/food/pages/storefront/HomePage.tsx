import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock } from 'lucide-react';
import { useStore } from '@/demos/food/hooks/useStore';
import { FO } from '@/demos/food/layouts/StorefrontLayout';

export function HomePage() {
  const { restaurants } = useStore();
  const featured = restaurants.filter((r) => r.featured);

  return (
    <div>
      <section className="relative overflow-hidden" style={{ backgroundColor: FO.redTint }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-5">Hot meals, happy faces,<br />delivered fast.</h1>
            <p className="text-lg opacity-80 mb-8 max-w-md">Order from the neighborhood's favorite kitchens — from sizzling curries to wood-fired pizza — and track it door to door.</p>
            <Link to="/food/restaurants" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white font-bold" style={{ backgroundColor: FO.red }}>
              Order Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {featured.slice(0, 4).map((r) => (
              <img key={r.id} src={r.image} alt={r.name} className="rounded-3xl w-full aspect-square object-cover shadow-lg" />
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-extrabold">Popular right now</h2>
          <Link to="/food/restaurants" className="text-sm font-semibold" style={{ color: FO.red }}>See all →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((r) => (
            <Link key={r.id} to={`/food/restaurant/${r.slug}`} className="rounded-3xl overflow-hidden border bg-white hover:shadow-xl transition-shadow" style={{ borderColor: FO.line }}>
              <img src={r.image} alt={r.name} className="w-full h-40 object-cover" />
              <div className="p-4">
                <p className="font-bold">{r.name}</p>
                <p className="text-xs opacity-60 mb-2">{r.cuisine}</p>
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {r.rating}</span>
                  <span className="flex items-center gap-1 opacity-60"><Clock className="w-3.5 h-3.5" /> {r.deliveryTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

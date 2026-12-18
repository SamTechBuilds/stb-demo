import { Link } from 'react-router-dom';
import { ArrowDown, Star } from 'lucide-react';
import { useStore } from '@/demos/hospitality/hooks/useStore';
import { STY, fraunces } from '@/demos/hospitality/layouts/StorefrontLayout';

export function HomePage() {
  const { hotels } = useStore();
  const featured = hotels.filter((h) => h.featured);

  return (
    <div>
      <section className="relative h-screen min-h-[640px] flex items-end">
        <img src={featured[0]?.heroImage} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pb-20 w-full text-white">
          <p className="uppercase tracking-[0.2em] text-xs mb-4 opacity-80">Quietly extraordinary stays</p>
          <h1 className="text-4xl sm:text-6xl leading-tight mb-6 max-w-2xl" style={fraunces}>Places worth slowing down for.</h1>
          <Link to="/hospitality/hotels" className="inline-block px-7 py-3.5 rounded-full font-semibold" style={{ backgroundColor: STY.gold, color: '#1a1206' }}>
            Explore Hotels
          </Link>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70">
          <ArrowDown className="w-5 h-5 animate-bounce" />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
        <h2 className="text-3xl mb-10" style={fraunces}>Featured hotels</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {featured.map((h) => (
            <Link key={h.id} to={`/hospitality/hotel/${h.slug}`} className="group block">
              <div className="overflow-hidden rounded-2xl mb-4">
                <img src={h.heroImage} alt={h.name} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <p className="text-xs uppercase tracking-wider opacity-60 mb-1">{h.location}, {h.country}</p>
              <p className="text-xl" style={fraunces}>{h.name}</p>
              <div className="flex items-center gap-1 text-sm mt-1"><Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {h.rating}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

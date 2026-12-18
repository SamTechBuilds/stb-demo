import { Link } from 'react-router-dom';
import { ArrowDown, Clock } from 'lucide-react';
import { useStore } from '@/demos/travel/hooks/useStore';
import { TM, playfair } from '@/demos/travel/layouts/StorefrontLayout';

export function HomePage() {
  const { trips } = useStore();
  const featured = trips.filter((t) => t.featured);

  return (
    <div>
      <section className="relative h-screen min-h-[640px] flex items-end">
        <img src={featured[0]?.heroImage} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pb-20 w-full text-white">
          <p className="uppercase tracking-[0.2em] text-xs mb-4 opacity-80">Small-group adventures, expertly led</p>
          <h1 className="text-4xl sm:text-6xl leading-tight mb-6 max-w-2xl" style={playfair}>Go further than the guidebook.</h1>
          <Link to="/travel/trips" className="inline-block px-7 py-3.5 rounded-full font-semibold" style={{ backgroundColor: TM.terracotta, color: '#fff' }}>
            Explore Trips
          </Link>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70">
          <ArrowDown className="w-5 h-5 animate-bounce" />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
        <h2 className="text-3xl mb-10" style={playfair}>Featured journeys</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {featured.map((t) => (
            <Link key={t.id} to={`/travel/trip/${t.slug}`} className="group block">
              <div className="overflow-hidden rounded-2xl mb-4">
                <img src={t.heroImage} alt={t.name} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <p className="text-xs uppercase tracking-wider opacity-60 mb-1">{t.region}</p>
              <p className="text-xl" style={playfair}>{t.name}</p>
              <div className="flex items-center gap-1 text-sm mt-1 opacity-70"><Clock className="w-3.5 h-3.5" /> {t.durationDays} days · from ${t.pricePerPerson.toLocaleString()}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

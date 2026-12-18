import { Link } from 'react-router-dom';
import { Play, Star } from 'lucide-react';
import { CLASSES, INSTRUCTORS } from '@/demos/training/data';
import { SB, serif } from '@/demos/training/layouts/StorefrontLayout';

export function HomePage() {
  const hero = CLASSES[2];
  const heroInstructor = INSTRUCTORS.find((i) => i.id === hero.instructorId);
  const featured = CLASSES.slice(0, 6);

  return (
    <div>
      <section className="relative overflow-hidden" style={{ minHeight: '70vh' }}>
        <img src={hero.heroImage} alt={hero.title} className="absolute inset-0 w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${SB.bg}00 0%, ${SB.bg} 95%)` }} />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 pt-32 pb-20 text-center">
          <p className="text-xs uppercase tracking-[0.25em] mb-5" style={{ color: SB.gold }}>Featured Class</p>
          <h1 className="text-4xl sm:text-6xl leading-tight mb-5" style={serif}>{hero.title}</h1>
          <p className="text-lg opacity-80 mb-2">{hero.tagline}</p>
          <p className="text-sm mb-8" style={{ color: SB.muted }}>Taught by {heroInstructor?.name}</p>
          <Link to={`/training/class/${hero.slug}`} className="inline-flex items-center gap-2 px-7 py-3 text-xs uppercase tracking-[0.15em] font-semibold" style={{ backgroundColor: SB.gold, color: '#1a1611' }}>
            <Play className="w-4 h-4" /> Watch the Trailer
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl mb-8" style={serif}>All Classes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((c) => {
            const instructor = INSTRUCTORS.find((i) => i.id === c.instructorId);
            return (
              <Link key={c.id} to={`/training/class/${c.slug}`} className="group">
                <div className="aspect-video overflow-hidden mb-3 relative">
                  <img src={c.image} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <p className="text-xs uppercase tracking-wide mb-1" style={{ color: SB.gold }}>{c.category}</p>
                <p className="font-medium mb-1" style={serif}>{c.title}</p>
                <p className="text-sm" style={{ color: SB.muted }}>{instructor?.name}</p>
                <p className="text-xs mt-1 flex items-center gap-1" style={{ color: SB.muted }}><Star className="w-3 h-3 fill-current" style={{ color: SB.gold }} /> {c.rating} · {c.studentsCount.toLocaleString()} students</p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

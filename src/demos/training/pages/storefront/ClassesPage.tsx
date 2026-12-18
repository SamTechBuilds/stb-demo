import { useSearchParams, Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { CATEGORIES, CLASSES, INSTRUCTORS } from '@/demos/training/data';
import { SB, serif } from '@/demos/training/layouts/StorefrontLayout';

export function ClassesPage() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? '';
  const filtered = category ? CLASSES.filter((c) => c.category === category) : CLASSES;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
      <h1 className="text-3xl mb-8" style={serif}>All Classes</h1>
      <div className="flex flex-wrap gap-2 mb-10">
        <button onClick={() => setParams({})} className="text-xs uppercase tracking-wide px-4 py-1.5" style={!category ? { backgroundColor: SB.gold, color: '#1a1611' } : { border: `1px solid ${SB.line}`, color: SB.muted }}>All</button>
        {CATEGORIES.map((c) => (
          <button key={c} onClick={() => setParams({ category: c })} className="text-xs uppercase tracking-wide px-4 py-1.5" style={category === c ? { backgroundColor: SB.gold, color: '#1a1611' } : { border: `1px solid ${SB.line}`, color: SB.muted }}>{c}</button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((c) => {
          const instructor = INSTRUCTORS.find((i) => i.id === c.instructorId);
          return (
            <Link key={c.id} to={`/training/class/${c.slug}`} className="group">
              <div className="aspect-video overflow-hidden mb-3"><img src={c.image} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /></div>
              <p className="text-xs uppercase tracking-wide mb-1" style={{ color: SB.gold }}>{c.category}</p>
              <p className="font-medium mb-1" style={serif}>{c.title}</p>
              <p className="text-sm" style={{ color: SB.muted }}>{instructor?.name}</p>
              <p className="text-xs mt-1 flex items-center gap-1" style={{ color: SB.muted }}><Star className="w-3 h-3 fill-current" style={{ color: SB.gold }} /> {c.rating} · ${c.price}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

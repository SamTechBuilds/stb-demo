import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '@/demos/construction/data';
import { formatCurrency } from '@/shared/utils/format';
import { BC, condensed } from '@/demos/construction/layouts/StorefrontLayout';

const STATUS_LABEL: Record<string, string> = { completed: 'Completed', 'in-progress': 'In Progress', planning: 'Planning' };

export function HomePage() {
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <div>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid lg:grid-cols-2 gap-10 items-end" style={{ borderBottom: `3px solid ${BC.line}` }}>
        <h1 className="text-5xl sm:text-6xl leading-[1.0] uppercase" style={condensed}>We build what lasts.</h1>
        <div>
          <p className="opacity-70 mb-6 max-w-md">Four decades of commercial, residential and infrastructure construction, delivered on schedule and built to code.</p>
          <Link to="/construction/contact" className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold uppercase" style={{ backgroundColor: BC.orange, color: '#fff' }}>
            Request a Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl uppercase mb-10" style={condensed}>Featured Projects</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px" style={{ backgroundColor: BC.line }}>
          {featured.map((p) => (
            <Link key={p.id} to={`/construction/project/${p.slug}`} className="group" style={{ backgroundColor: BC.bg }}>
              <div className="aspect-[4/3] overflow-hidden relative">
                <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-3 left-3 text-[10px] uppercase font-bold px-2 py-1" style={{ backgroundColor: BC.ink, color: '#fff' }}>{STATUS_LABEL[p.status]}</span>
              </div>
              <div className="p-5">
                <p className="text-xs uppercase font-semibold tracking-wide mb-1" style={{ color: BC.orange }}>{p.sector}</p>
                <p className="text-lg uppercase mb-1" style={condensed}>{p.name}</p>
                <p className="text-sm opacity-60">{p.location} · {formatCurrency(p.value)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

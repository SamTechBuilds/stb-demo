import { useSearchParams, Link } from 'react-router-dom';
import { SECTORS, PROJECTS } from '@/demos/construction/data';
import { formatCurrency } from '@/shared/utils/format';
import { BC, condensed } from '@/demos/construction/layouts/StorefrontLayout';

const STATUS_LABEL: Record<string, string> = { completed: 'Completed', 'in-progress': 'In Progress', planning: 'Planning' };

export function ProjectsPage() {
  const [params, setParams] = useSearchParams();
  const sector = params.get('sector') ?? '';
  const filtered = sector ? PROJECTS.filter((p) => p.sector === sector) : PROJECTS;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
      <h1 className="text-3xl uppercase mb-8" style={condensed}>Our Projects</h1>
      <div className="flex flex-wrap gap-2 mb-10">
        <button onClick={() => setParams({})} className="text-xs font-bold uppercase px-4 py-2" style={!sector ? { backgroundColor: BC.ink, color: '#fff' } : { border: `2px solid ${BC.line}` }}>All</button>
        {SECTORS.map((s) => (
          <button key={s} onClick={() => setParams({ sector: s })} className="text-xs font-bold uppercase px-4 py-2" style={sector === s ? { backgroundColor: BC.ink, color: '#fff' } : { border: `2px solid ${BC.line}` }}>{s}</button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ backgroundColor: BC.line }}>
        {filtered.map((p) => (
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
    </div>
  );
}

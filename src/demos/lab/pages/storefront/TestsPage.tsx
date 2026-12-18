import { useSearchParams, Link } from 'react-router-dom';
import { CATEGORIES, TESTS } from '@/demos/lab/data';
import { LC } from '@/demos/lab/layouts/StorefrontLayout';

export function TestsPage() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? '';
  const filtered = category ? TESTS.filter((t) => t.category === category) : TESTS;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-2xl font-bold mb-6">Test Catalog</h1>
      <div className="flex flex-wrap gap-2 mb-8 border-b pb-6" style={{ borderColor: LC.line }}>
        <button onClick={() => setParams({})} className="text-xs font-semibold px-3 py-1.5" style={!category ? { backgroundColor: LC.ink, color: '#fff' } : { border: `1px solid ${LC.line}` }}>All</button>
        {CATEGORIES.map((c) => (
          <button key={c} onClick={() => setParams({ category: c })} className="text-xs font-semibold px-3 py-1.5" style={category === c ? { backgroundColor: LC.ink, color: '#fff' } : { border: `1px solid ${LC.line}` }}>{c}</button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-px" style={{ backgroundColor: LC.line }}>
        {filtered.map((t) => (
          <Link key={t.id} to={`/lab/test/${t.slug}`} className="p-5 bg-white hover:bg-[#f6f7f8] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: LC.blue }}>{t.category}</p>
              <p className="font-semibold">{t.name}</p>
              <p className="text-sm opacity-60">{t.description}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="font-semibold">${t.price}</p>
              <p className="text-xs opacity-60">{t.turnaround}{t.fastingRequired ? ' · Fasting required' : ''}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

import { useSearchParams, Link } from 'react-router-dom';
import { Star, Users } from 'lucide-react';
import { COURSES, SUBJECTS } from '@/demos/education/data';
import { EM, bento } from '@/demos/education/layouts/StorefrontLayout';

export function CoursesPage() {
  const [params, setParams] = useSearchParams();
  const subject = params.get('subject') ?? '';
  const filtered = subject ? COURSES.filter((c) => c.subject === subject) : COURSES;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-2xl font-bold mb-6" style={bento}>Course Catalog</h1>
      <div className="flex flex-wrap gap-2 mb-10">
        <button onClick={() => setParams({})} className="text-xs font-semibold px-3.5 py-1.5 rounded-full" style={!subject ? { backgroundColor: EM.indigo, color: '#fff' } : { border: `1px solid ${EM.line}` }}>All</button>
        {SUBJECTS.map((s) => (
          <button key={s} onClick={() => setParams({ subject: s })} className="text-xs font-semibold px-3.5 py-1.5 rounded-full" style={subject === s ? { backgroundColor: EM.indigo, color: '#fff' } : { border: `1px solid ${EM.line}` }}>{s}</button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((c) => (
          <Link key={c.id} to={`/education/course/${c.slug}`} className="rounded-3xl overflow-hidden hover:shadow-md transition-shadow" style={{ backgroundColor: EM.card, border: `1px solid ${EM.line}` }}>
            <img src={c.image} alt={c.title} className="w-full aspect-video object-cover" />
            <div className="p-4">
              <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: EM.indigo }}>{c.subject} · {c.level}</p>
              <p className="font-semibold mb-1">{c.title}</p>
              <p className="text-sm opacity-60 mb-3">{c.instructor} · {c.duration}</p>
              <div className="flex items-center justify-between text-xs opacity-70">
                <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 fill-current" style={{ color: EM.amber }} /> {c.rating}</span>
                <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {c.enrolledCount}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

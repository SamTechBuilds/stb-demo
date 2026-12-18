import { Link } from 'react-router-dom';
import { ArrowRight, Users, Star, BookOpen } from 'lucide-react';
import { COURSES, SUBJECTS } from '@/demos/education/data';
import { EM, bento } from '@/demos/education/layouts/StorefrontLayout';

export function HomePage() {
  const featured = COURSES.slice(0, 3);
  const totalStudents = COURSES.reduce((s, c) => s + c.enrolledCount, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[140px]">
        <div className="col-span-2 row-span-2 rounded-3xl p-8 flex flex-col justify-between" style={{ backgroundColor: EM.indigo }}>
          <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight" style={bento}>Learning, organized around real people.</h1>
          <Link to="/education/courses" className="inline-flex items-center gap-2 text-sm font-semibold text-white self-start px-5 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 transition-colors">
            Browse Courses <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="rounded-3xl p-5 flex flex-col justify-between" style={{ backgroundColor: EM.card, border: `1px solid ${EM.line}` }}>
          <BookOpen className="w-6 h-6" style={{ color: EM.indigo }} />
          <div><p className="text-2xl font-bold" style={bento}>{COURSES.length}</p><p className="text-xs opacity-60">Active Courses</p></div>
        </div>
        <div className="rounded-3xl p-5 flex flex-col justify-between" style={{ backgroundColor: EM.amberTint }}>
          <Users className="w-6 h-6" style={{ color: EM.amber }} />
          <div><p className="text-2xl font-bold" style={bento}>{totalStudents}+</p><p className="text-xs opacity-60">Students Enrolled</p></div>
        </div>

        <div className="col-span-2 rounded-3xl p-5 flex items-center gap-4" style={{ backgroundColor: EM.indigoTint }}>
          <Star className="w-6 h-6 shrink-0" style={{ color: EM.indigo }} />
          <p className="text-sm font-medium">Average course rating of 4.7 across all subjects, from student feedback.</p>
        </div>

        {SUBJECTS.slice(0, 2).map((s, i) => (
          <Link key={s} to={`/education/courses?subject=${encodeURIComponent(s)}`} className="rounded-3xl p-5 flex flex-col justify-end hover:shadow-md transition-shadow" style={{ backgroundColor: i === 0 ? EM.amberTint : EM.card, border: i === 1 ? `1px solid ${EM.line}` : undefined }}>
            <p className="font-semibold text-sm">{s}</p>
            <p className="text-xs opacity-60">{COURSES.filter((c) => c.subject === s).length} courses</p>
          </Link>
        ))}
      </div>

      <section className="mt-16">
        <h2 className="text-2xl font-bold mb-8" style={bento}>Explore Subjects</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {SUBJECTS.map((s) => (
            <Link key={s} to={`/education/courses?subject=${encodeURIComponent(s)}`} className="rounded-2xl p-4 text-center hover:shadow-md transition-shadow" style={{ backgroundColor: EM.card, border: `1px solid ${EM.line}` }}>
              <p className="text-sm font-semibold">{s}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-2xl font-bold" style={bento}>Popular Courses</h2>
          <Link to="/education/courses" className="text-sm font-medium" style={{ color: EM.indigo }}>View All →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {featured.map((c) => (
            <Link key={c.id} to={`/education/course/${c.slug}`} className="rounded-3xl overflow-hidden hover:shadow-md transition-shadow" style={{ backgroundColor: EM.card, border: `1px solid ${EM.line}` }}>
              <img src={c.image} alt={c.title} className="w-full aspect-video object-cover" />
              <div className="p-4">
                <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: EM.indigo }}>{c.subject}</p>
                <p className="font-semibold mb-1">{c.title}</p>
                <p className="text-sm opacity-60">{c.instructor} · {c.duration}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, FileCheck } from 'lucide-react';
import { CATEGORIES, TESTS } from '@/demos/lab/data';
import { LC } from '@/demos/lab/layouts/StorefrontLayout';

export function HomePage() {
  return (
    <div>
      <section className="border-b" style={{ borderColor: LC.line }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide uppercase mb-4" style={{ color: LC.blue }}>Diagnostic Testing, Simplified</p>
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-5">Book a lab test. Get clear results, fast.</h1>
            <p className="opacity-70 max-w-xl mb-8">Twelve test panels across six categories, walk-in collection centers, and results delivered as soon as they're ready.</p>
            <Link to="/lab/tests" className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white" style={{ backgroundColor: LC.blue }}>
              Browse Tests <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {[{ icon: Clock, label: 'Results in 24–72 hours' }, { icon: MapPin, label: '3 collection centers' }, { icon: FileCheck, label: '12 test panels' }, { icon: ArrowRight, label: 'Online booking' }].map((f) => (
              <div key={f.label} className="p-5 border flex flex-col gap-3" style={{ borderColor: LC.line }}>
                <f.icon className="w-5 h-5" style={{ color: LC.blue }} />
                <p className="text-sm font-medium">{f.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-xl font-bold mb-8">Test Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-t border-l" style={{ borderColor: LC.line }}>
          {CATEGORIES.map((c) => {
            const count = TESTS.filter((t) => t.category === c).length;
            return (
              <Link key={c} to={`/lab/tests?category=${encodeURIComponent(c)}`} className="p-5 border-r border-b hover:bg-[#f6f7f8] transition-colors" style={{ borderColor: LC.line }}>
                <p className="text-sm font-semibold mb-1">{c}</p>
                <p className="text-xs opacity-60">{count} test{count !== 1 ? 's' : ''}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-xl font-bold">Popular Tests</h2>
          <Link to="/lab/tests" className="text-sm font-medium" style={{ color: LC.blue }}>View All →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ backgroundColor: LC.line }}>
          {TESTS.slice(0, 6).map((t) => (
            <Link key={t.id} to={`/lab/test/${t.slug}`} className="p-6 bg-white hover:bg-[#f6f7f8] transition-colors">
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: LC.blue }}>{t.category}</p>
              <p className="font-semibold mb-2">{t.name}</p>
              <p className="text-sm opacity-60 mb-4">{t.description}</p>
              <div className="flex justify-between text-xs opacity-60"><span>{t.turnaround}</span><span>${t.price}</span></div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

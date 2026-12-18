import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useStore } from '@/demos/professional/hooks/useStore';
import { PC, serif } from '@/demos/professional/layouts/StorefrontLayout';

export function HomePage() {
  const { services, caseStudies } = useStore();

  return (
    <div>
      <section className="border-b-2" style={{ borderColor: PC.ink }}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-8">
            <h1 className="text-4xl sm:text-6xl leading-[1.05] mb-7" style={serif}>Clear thinking for complex decisions.</h1>
            <p className="text-lg max-w-xl mb-8" style={{ color: PC.muted }}>We advise leadership teams on strategy, technology, risk and transformation — pairing senior judgment with the analytical rigor to back it.</p>
            <Link to="/professional/contact" className="inline-flex items-center gap-2 px-7 py-3.5 font-bold text-white" style={{ backgroundColor: PC.ink }}>
              Request a Consultation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="md:col-span-4 grid grid-cols-2 gap-px" style={{ backgroundColor: PC.line }}>
            {[['40+', 'Countries'], ['12K', 'Consultants'], ['900+', 'Clients served'], ['35', 'Years in practice']].map(([n, l]) => (
              <div key={l} className="bg-white p-5">
                <p className="text-2xl font-bold">{n}</p>
                <p className="text-xs mt-1" style={{ color: PC.muted }}>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Our Services</h2>
          <Link to="/professional/services" className="text-sm font-semibold flex items-center gap-1">All services <ArrowRight className="w-3.5 h-3.5" /></Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 divide-x-0 sm:divide-x-2 border-2" style={{ borderColor: PC.ink }}>
          {services.map((s) => (
            <Link key={s.id} to={`/professional/service/${s.slug}`} className="p-6 hover:bg-stone-50 border-b-2 sm:border-b-0 last:border-b-0" style={{ borderColor: PC.ink }}>
              <p className="font-bold mb-2">{s.name}</p>
              <p className="text-sm" style={{ color: PC.muted }}>{s.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <h2 className="text-2xl font-bold mb-8">Selected Case Studies</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {caseStudies.slice(0, 3).map((cs) => (
            <Link key={cs.id} to="/professional/case-studies" className="group">
              <img src={cs.image} alt={cs.title} className="w-full h-44 object-cover mb-4 grayscale group-hover:grayscale-0 transition-all" />
              <p className="text-xs uppercase tracking-wider mb-1" style={{ color: PC.muted }}>{cs.sector}</p>
              <p className="font-bold">{cs.title}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

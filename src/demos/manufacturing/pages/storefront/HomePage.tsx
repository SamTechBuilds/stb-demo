import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, Factory, Shield, Wrench, Clock, Award, Truck,
  Car, Plane, Zap, Building2, Package, Cog,
} from 'lucide-react';
import { useManufacturingStore } from '../../hooks/useManufacturingStore';
import { CATEGORIES } from '../../data/products';

const IC = {
  carbon: '#0C0C0C',
  forge: '#E8540C',
  steel: '#71717A',
} as const;

const STATS = [
  { value: '24+', label: 'Years Experience' },
  { value: '500+', label: 'Machines Delivered' },
  { value: '120+', label: 'Active Clients' },
  { value: '6', label: 'Manufacturing Units' },
];

const SOLUTIONS_INDUSTRIES = [
  { name: 'Automotive', code: 'AUTO', icon: Car, desc: 'Precision components, jigs, fixtures and sub-assemblies for OEMs and Tier-1 suppliers.' },
  { name: 'Aerospace & Defence', code: 'AERO', icon: Plane, desc: 'High-tolerance machined parts for aerospace structural and engine assemblies.' },
  { name: 'Electrical & Electronics', code: 'ELEC', icon: Zap, desc: 'Motor housings, transformer cores, busbar assemblies and switchgear enclosures.' },
  { name: 'Construction & Infrastructure', code: 'INFRA', icon: Building2, desc: 'Structural steel fabrication, heavy equipment components and infrastructure hardware.' },
  { name: 'Packaging Machinery', code: 'PACK', icon: Package, desc: 'Complete packaging machines and spares for FMCG, pharma and food processing.' },
  { name: 'Textile Machinery', code: 'TXTL', icon: Cog, desc: 'Precision parts for spinning, weaving and finishing machinery.' },
];

const STRENGTHS = [
  { icon: Factory, title: 'Advanced Manufacturing', desc: 'CNC, laser and fabrication facilities across six production units.' },
  { icon: Shield, title: 'Quality Assurance', desc: 'ISO 9001:2015 certified processes with in-house metrology lab.' },
  { icon: Wrench, title: 'Custom Engineering', desc: 'Dedicated design team for custom solutions and OEM components.' },
  { icon: Clock, title: 'On-Time Delivery', desc: 'Structured project management ensuring delivery milestones are met.' },
  { icon: Award, title: 'Industry Certifications', desc: 'Compliant with international standards including CE, BIS, ASME.' },
  { icon: Truck, title: 'Pan-India Service', desc: 'Sales and service network across major industrial cities.' },
];

export function HomePage() {
  const { products } = useManufacturingStore();
  const featured = products.filter((p) => p.featured).slice(0, 4);

  return (
    <div>
      {/* ── Hero ── */}
      <section style={{ background: IC.carbon }} className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: `linear-gradient(${IC.forge} 1px, transparent 1px), linear-gradient(90deg, ${IC.forge} 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />
        <div className="max-w-7xl mx-auto px-4 py-24 md:py-36 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs tracking-[0.3em] uppercase mb-6" style={{ color: IC.forge }}>
              Precision Engineering · Industrial Solutions
            </p>
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6"
              style={{ fontFamily: "'Space Grotesk', system-ui" }}
            >
              Manufacturing excellence for the industries that build the world
            </h1>
            <p className="text-zinc-400 text-lg mb-10 leading-relaxed max-w-xl">
              CNC machinery, industrial motors, electrical systems and fabrication equipment — engineered, manufactured and delivered to specification.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/manufacturing/products"
                className="px-6 py-3 text-white font-semibold text-sm flex items-center gap-2 hover:opacity-90 transition-opacity"
                style={{ background: IC.forge }}
              >
                View Products <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/manufacturing/rfq"
                className="px-6 py-3 border-2 border-zinc-700 text-zinc-300 font-semibold text-sm hover:border-zinc-500 hover:text-white transition-colors"
              >
                Request Quotation
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="border-b-2 border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4">
          {STATS.map((s, i) => (
            <div key={s.label} className={`text-center py-3 ${i < 3 ? 'md:border-r-2 border-zinc-200' : ''}`}>
              <p className="text-3xl md:text-4xl font-bold text-zinc-900 font-mono">{s.value}</p>
              <p className="text-xs text-zinc-500 mt-1 uppercase tracking-wider">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-[10px] text-zinc-400 font-mono pb-2">Figures are fictional and for illustration only.</p>
      </section>

      {/* ── Solutions by Industry — editorial, asymmetric, technical ── */}
      <section className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 leading-tight" style={{ fontFamily: "'Space Grotesk', system-ui" }}>
              Solutions engineered for six core sectors
            </h2>
            <p className="text-zinc-500 mt-4 leading-relaxed">
              Every sector has its own tolerances, materials and certification requirements. We organize our capability around that reality rather than a one-size catalogue.
            </p>
            <Link to="/manufacturing/industries" className="inline-flex items-center gap-1.5 mt-6 text-sm font-semibold hover:gap-2.5 transition-all" style={{ color: IC.forge }}>
              View all industries <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="divide-y-2 divide-zinc-200 border-t-2 border-b-2 border-zinc-200">
            {SOLUTIONS_INDUSTRIES.map((ind) => (
              <Link
                key={ind.code}
                to={`/manufacturing/industries`}
                className="group flex items-start gap-5 py-6 hover:bg-zinc-50 transition-colors -mx-2 px-2"
              >
                <div className="w-11 h-11 shrink-0 flex items-center justify-center border-2 border-zinc-900 group-hover:border-[#E8540C] group-hover:bg-[#E8540C] transition-colors">
                  <ind.icon className="w-5 h-5 text-zinc-900 group-hover:text-white transition-colors" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-zinc-400">{ind.code}</span>
                  </div>
                  <p className="font-semibold text-zinc-900" style={{ fontFamily: "'Space Grotesk', system-ui" }}>{ind.name}</p>
                  <p className="text-sm text-zinc-500 mt-1 leading-relaxed">{ind.desc}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-300 group-hover:text-zinc-900 group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories — kept as bordered grid since it's a browsable index, distinct from the industries list above ── */}
      <section style={{ background: IC.carbon }} className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] uppercase mb-2" style={{ color: IC.forge }}>Our Range</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', system-ui" }}>
                Product Categories
              </h2>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-0 border-2 border-zinc-700">
            {CATEGORIES.map((cat, i) => (
              <Link
                key={cat.id}
                to={`/manufacturing/products?category=${encodeURIComponent(cat.name)}`}
                className={`p-6 group transition-colors hover:bg-zinc-800/50 ${
                  i < CATEGORIES.length - 1 ? 'border-b-2 sm:border-b-2 border-zinc-800' : ''
                } ${i % 3 !== 2 ? 'lg:border-r-2 border-zinc-800' : ''} ${i % 2 === 0 ? 'sm:border-r-2 lg:border-r-0 border-zinc-800' : ''}`}
              >
                <span className="text-2xl block mb-2">{cat.icon}</span>
                <p className="font-semibold text-white group-hover:text-[#E8540C] transition-colors" style={{ fontFamily: "'Space Grotesk', system-ui" }}>
                  {cat.name}
                </p>
                <p className="text-sm text-zinc-400 mt-1">{cat.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] uppercase mb-2 text-zinc-400">Selected Equipment</p>
              <h2 className="text-2xl md:text-3xl font-bold text-zinc-900" style={{ fontFamily: "'Space Grotesk', system-ui" }}>
                Featured Products
              </h2>
            </div>
            <Link to="/manufacturing/products" className="text-sm font-medium flex items-center gap-1.5 hover:gap-2.5 transition-all shrink-0" style={{ color: IC.forge }}>
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((p) => (
              <Link
                key={p.id}
                to={`/manufacturing/products/${p.slug}`}
                className="group border-2 border-zinc-200 hover:border-zinc-900 bg-white transition-colors"
              >
                <div className="aspect-[4/3] bg-zinc-100 overflow-hidden">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform" />
                </div>
                <div className="p-4">
                  <p className="font-mono text-[10px] tracking-wider uppercase mb-1" style={{ color: IC.forge }}>{p.category}</p>
                  <p className="font-semibold text-zinc-900 text-sm leading-snug" style={{ fontFamily: "'Space Grotesk', system-ui" }}>{p.name}</p>
                  <p className="text-xs text-zinc-400 font-mono mt-2">{p.sku}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Strengths — numbered table rhythm, distinct from the two bordered-grid sections already used ── */}
      <section className="border-t-2 border-zinc-900" style={{ background: IC.carbon }}>
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] uppercase mb-2" style={{ color: IC.forge }}>Differentiators</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight" style={{ fontFamily: "'Space Grotesk', system-ui" }}>
                Why manufacturers choose IndustryConnect
              </h2>
            </div>
            <div>
              {STRENGTHS.map((s, i) => (
                <div key={s.title} className={`flex items-start gap-6 py-5 ${i < STRENGTHS.length - 1 ? 'border-b border-zinc-800' : ''}`}>
                  <span className="font-mono text-sm text-zinc-600 pt-0.5 w-6 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                  <s.icon className="w-5 h-5 shrink-0 mt-0.5" style={{ color: IC.forge }} />
                  <div className="min-w-0">
                    <p className="font-semibold text-white" style={{ fontFamily: "'Space Grotesk', system-ui" }}>{s.title}</p>
                    <p className="text-sm text-zinc-400 mt-1 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="text-[10px] text-zinc-600 font-mono mt-8">All certifications and claims are fictional for this demonstration.</p>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:flex items-center justify-between gap-10 border-2 border-zinc-900 p-8 md:p-10">
          <div className="mb-6 md:mb-0">
            <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 mb-3" style={{ fontFamily: "'Space Grotesk', system-ui" }}>
              Ready to discuss your requirements?
            </h2>
            <p className="text-zinc-500 max-w-md">
              Submit a Request for Quotation and our engineering team will respond within 24 hours.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Link
              to="/manufacturing/rfq"
              className="inline-flex items-center gap-2 px-8 py-3 text-white font-semibold text-sm hover:opacity-90 transition-opacity"
              style={{ background: IC.forge }}
            >
              Request Quotation <ArrowRight className="w-4 h-4" />
            </Link>
            <p className="text-[10px] text-zinc-400 font-mono mt-2">Demo — no real quotation will be generated.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

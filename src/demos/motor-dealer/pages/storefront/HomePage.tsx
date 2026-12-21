import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Car, Bike, ShieldCheck, Award, Users } from 'lucide-react';
import { useStore } from '@/demos/motor-dealer/hooks/useStore';
import { formatCurrency } from '@/shared/utils/format';
import { MD, serif } from '@/demos/motor-dealer/layouts/StorefrontLayout';

export function HomePage() {
  const { vehicles } = useStore();
  const featured = vehicles.filter((v) => v.featured && v.status === 'available').slice(0, 4);
  const newArrivals = [...vehicles]
    .filter((v) => v.condition === 'new')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3);

  return (
    <div>
      {/* ── Cinematic hero ── */}
      <section className="relative overflow-hidden min-h-[640px] flex items-end" style={{ backgroundColor: '#0a0a0d' }}>
        <div className="absolute inset-0">
          <img
            src={featured[0]?.images[0] ?? 'https://images.unsplash.com/photo-1773940792913-94baf5fa0130?auto=format&fit=crop&w=1600&q=80'}
            alt=""
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(0deg, #0a0a0d 10%, rgba(10,10,13,0.55) 55%, rgba(10,10,13,0.75) 100%)' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24 pt-40 w-full">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-white/70 mb-5">
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: MD.accent }} />
              New &amp; Pre-Owned · Motorcycles &amp; Cars
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.08] max-w-2xl text-white" style={serif}>
              Find the vehicle that fits how you actually drive.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/65 max-w-xl leading-relaxed">
              {vehicles.length} vehicles across cruisers, sport bikes, adventure tourers, sedans and SUVs —
              each one inspected, priced honestly, and ready for a test drive.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/motor-dealer/inventory"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: MD.accent }}
              >
                Browse Inventory <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/motor-dealer/test-drive"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white border border-white/25 hover:bg-white/10 transition-colors"
              >
                Book a Test Drive
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Quick category split ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-14 relative z-10 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Link
            to="/motor-dealer/inventory?kind=motorcycle"
            className="group relative rounded-2xl overflow-hidden h-48 flex items-end p-6"
            style={{ backgroundColor: MD.panel, border: `1px solid ${MD.border}` }}
          >
            <Bike className="absolute right-6 top-6 w-16 h-16 text-white/10" strokeWidth={1} />
            <div>
              <p className="text-xs uppercase tracking-wider text-white/50 mb-1">Motorcycles</p>
              <p className="text-xl font-semibold text-white group-hover:text-white/90">
                {vehicles.filter((v) => v.kind === 'motorcycle').length} models available
              </p>
            </div>
          </Link>
          <Link
            to="/motor-dealer/inventory?kind=car"
            className="group relative rounded-2xl overflow-hidden h-48 flex items-end p-6"
            style={{ backgroundColor: MD.panel, border: `1px solid ${MD.border}` }}
          >
            <Car className="absolute right-6 top-6 w-16 h-16 text-white/10" strokeWidth={1} />
            <div>
              <p className="text-xs uppercase tracking-wider text-white/50 mb-1">Cars</p>
              <p className="text-xl font-semibold text-white group-hover:text-white/90">
                {vehicles.filter((v) => v.kind === 'car').length} models available
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* ── Featured vehicles — editorial cards ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <p className="text-xs uppercase tracking-wider mb-2" style={{ color: MD.accentLight }}>Featured</p>
            <h2 className="text-3xl" style={serif}>This Month's Highlights</h2>
          </div>
          <Link to="/motor-dealer/inventory" className="text-sm text-white/60 hover:text-white transition-colors">
            View all inventory →
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {featured.map((v, i) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={`/motor-dealer/vehicle/${v.slug}`}
                className="group block rounded-2xl overflow-hidden"
                style={{ backgroundColor: MD.panel, border: `1px solid ${MD.border}` }}
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={v.images[0]} alt={v.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <p className="text-xs uppercase tracking-wider text-white/40 mb-1">{v.brand} · {v.category}</p>
                  <h3 className="text-xl text-white mb-2" style={serif}>{v.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-white">{formatCurrency(v.price)}</span>
                    <span className="text-sm text-white/50 group-hover:text-white transition-colors flex items-center gap-1">
                      Details <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── New arrivals strip ── */}
      <section className="py-16 sm:py-20" style={{ backgroundColor: MD.panel, borderTop: `1px solid ${MD.border}`, borderBottom: `1px solid ${MD.border}` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl mb-8" style={serif}>Just Arrived</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {newArrivals.map((v) => (
              <Link key={v.id} to={`/motor-dealer/vehicle/${v.slug}`} className="group flex gap-4 items-center">
                <div className="w-24 h-20 rounded-lg overflow-hidden shrink-0">
                  <img src={v.images[0]} alt={v.name} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white group-hover:text-white/80 truncate">{v.name}</p>
                  <p className="text-xs text-white/45">{v.year} · {formatCurrency(v.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust strip ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          {[
            { icon: ShieldCheck, title: 'Inspected & Certified', desc: 'Every used vehicle passes a documented multi-point inspection before listing.' },
            { icon: Award, title: 'Transparent Pricing', desc: 'No hidden fees — the price shown is the price you negotiate from.' },
            { icon: Users, title: 'Dedicated Test Drives', desc: 'Book a slot at any of our three locations, at a time that suits you.' },
          ].map((item) => (
            <div key={item.title}>
              <item.icon className="w-6 h-6 mb-4" style={{ color: MD.accentLight }} />
              <h3 className="text-white font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

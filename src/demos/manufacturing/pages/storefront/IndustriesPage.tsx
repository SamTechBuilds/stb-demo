import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';

const IC = { forge: '#E8540C', carbon: '#0C0C0C' } as const;

const INDUSTRIES = [
  {
    name: 'Automotive',
    code: 'AUTO',
    desc: 'Precision components, jigs, fixtures and sub-assemblies for OEMs and Tier-1 suppliers. Engine parts, transmission housings, brake components and body-in-white tooling.',
    products: ['CNC machined housings', 'Stamping dies', 'Assembly fixtures', 'Powertrain components'],
  },
  {
    name: 'Aerospace & Defence',
    code: 'AERO',
    desc: 'High-tolerance machined parts for aerospace structural and engine assemblies. Aluminium and titanium machining, special process certifications.',
    products: ['Structural brackets', 'Engine mount components', 'Landing gear parts', 'Avionics enclosures'],
  },
  {
    name: 'Electrical & Electronics',
    code: 'ELEC',
    desc: 'Motor housings, transformer cores, busbar assemblies and switchgear enclosures. Copper and aluminium processing with tight electrical specifications.',
    products: ['Motor end shields', 'Busbar assemblies', 'Panel enclosures', 'Heat sinks'],
  },
  {
    name: 'Construction & Infrastructure',
    code: 'INFRA',
    desc: 'Structural steel fabrication, heavy equipment components and infrastructure hardware. Bridge components, pre-engineered building parts and anchor systems.',
    products: ['Structural members', 'Base plates & anchors', 'Lifting equipment', 'Pipe supports'],
  },
  {
    name: 'Packaging Machinery',
    code: 'PACK',
    desc: 'Complete packaging machines and spares for FMCG, pharma and food processing. Filling, sealing, labelling and cartoning machine components.',
    products: ['Filling nozzles', 'Sealing bars', 'Conveyor rollers', 'Carton erector parts'],
  },
  {
    name: 'Textile Machinery',
    code: 'TXTL',
    desc: 'Precision parts for spinning, weaving and finishing machinery. Spindle assemblies, loom components and calendar rollers.',
    products: ['Spindle assemblies', 'Loom gears', 'Calendar rollers', 'Beam flanges'],
  },
];

export function IndustriesPage() {
  return (
    <div>
      {/* Header */}
      <section style={{ background: IC.carbon }} className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
            <p className="font-mono text-xs tracking-[0.3em] uppercase mb-3" style={{ color: IC.forge }}>Sectors</p>
            <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight" style={{ fontFamily: "'Space Grotesk', system-ui" }}>
              Industries We Serve
            </h1>
            <p className="text-zinc-400 max-w-2xl mt-4 leading-relaxed">
              Manufacturing and supply partnerships across six major industrial sectors. Each with dedicated product engineering and application support.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industry grid */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="space-y-5">
          {INDUSTRIES.map((ind, i) => (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="border-2 border-zinc-200 hover:border-zinc-900 transition-colors"
            >
              <div className="md:flex">
                {/* Code badge column */}
                <div className="md:w-20 shrink-0 flex items-center justify-center py-4 md:py-0 md:border-r-2 border-zinc-200 bg-zinc-50">
                  <span className="font-mono text-xs font-bold tracking-widest" style={{ color: IC.forge }}>{ind.code}</span>
                </div>
                {/* Content */}
                <div className="flex-1 p-5 md:p-6">
                  <h2 className="text-lg font-bold text-zinc-900 mb-2" style={{ fontFamily: "'Space Grotesk', system-ui" }}>{ind.name}</h2>
                  <p className="text-zinc-600 text-sm leading-relaxed mb-4">{ind.desc}</p>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400 mb-2">Typical Products</p>
                    <div className="flex flex-wrap gap-2">
                      {ind.products.map((p) => (
                        <span key={p} className="text-xs border border-zinc-300 text-zinc-600 px-2.5 py-1 font-mono">{p}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <p className="text-[10px] text-zinc-400 font-mono mt-6">All industry descriptions and products are fictional for this demonstration.</p>
      </section>

      {/* CTA */}
      <section style={{ background: IC.carbon }} className="py-14">
        <div className="max-w-7xl mx-auto px-4 md:flex md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', system-ui" }}>
              Looking for a manufacturing partner?
            </h2>
            <p className="text-zinc-400 text-sm mt-1 max-w-lg">
              Tell us about your industry requirements and we'll match the right engineering capability.
            </p>
          </div>
          <Link
            to="/manufacturing/rfq"
            className="mt-4 md:mt-0 inline-flex items-center gap-2 px-6 py-3 text-white text-sm font-semibold hover:opacity-90 transition-opacity shrink-0"
            style={{ background: IC.forge }}
          >
            <FileText className="w-4 h-4" /> Request Quotation
          </Link>
        </div>
        <p className="max-w-7xl mx-auto px-4 text-[10px] text-zinc-500 font-mono mt-3">This is a demo. No real quotation will be generated.</p>
      </section>
    </div>
  );
}

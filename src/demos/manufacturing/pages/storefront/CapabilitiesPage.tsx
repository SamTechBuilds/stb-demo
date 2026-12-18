import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Cog, Flame, Layers, ShieldCheck, Package, Wrench, FileText } from 'lucide-react';

const IC = { forge: '#E8540C', carbon: '#0C0C0C' } as const;

const CAPABILITIES = [
  {
    icon: Cog,
    title: 'CNC Machining',
    desc: 'Precision machining on 3-axis and 5-axis CNC centres. Milling, turning, boring, drilling and threading for ferrous and non-ferrous metals. Tolerances to ±0.01mm on critical dimensions.',
    specs: ['5-axis simultaneous milling', 'CNC turning up to Ø600mm', 'Wire EDM and sinker EDM', 'Surface finish Ra 0.4µm achievable'],
  },
  {
    icon: Flame,
    title: 'Metal Fabrication',
    desc: 'Sheet metal processing, structural fabrication and welding. Laser cutting up to 20mm MS, press brake forming, MIG/TIG/spot welding with certified welders.',
    specs: ['Fibre laser cutting 6kW', 'Press brake up to 300T × 4m', 'MIG / TIG / Spot welding', 'Shot blasting and powder coating'],
  },
  {
    icon: Layers,
    title: 'Assembly & Integration',
    desc: 'Mechanical and electro-mechanical assembly lines for sub-assemblies and complete machines. Torque-controlled fastening, alignment verification and functional testing.',
    specs: ['Sub-assembly and final assembly', 'Pneumatic and hydraulic integration', 'Electrical panel mounting', 'Run-in and endurance testing'],
  },
  {
    icon: ShieldCheck,
    title: 'Quality Control',
    desc: 'In-house metrology lab with coordinate measuring machine, optical comparators, hardness testers and surface profilers. First-article inspection and batch inspection per sampling plans.',
    specs: ['CMM inspection (Zeiss)', 'Hardness testing (Rockwell, Brinell)', 'Surface roughness profiling', 'Material test certificates'],
  },
  {
    icon: Package,
    title: 'Packaging & Logistics',
    desc: 'Industrial packaging with VCI protection, custom wooden crating and foam cushioning. Domestic shipping via dedicated logistics partners; export packaging per ISPM-15.',
    specs: ['VCI rust-preventive packaging', 'Custom crating for heavy machinery', 'Pan-India door delivery', 'Export packaging & documentation'],
  },
  {
    icon: Wrench,
    title: 'Custom Manufacturing',
    desc: 'End-to-end contract manufacturing from design review through prototyping to series production. Reverse engineering, material selection consulting and design-for-manufacturing support.',
    specs: ['Prototype to production', 'Reverse engineering / 3D scanning', 'DFM consultation', 'Small batch and volume runs'],
  },
];

export function CapabilitiesPage() {
  return (
    <div>
      {/* Header */}
      <section style={{ background: IC.carbon }} className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
            <p className="font-mono text-xs tracking-[0.3em] uppercase mb-3" style={{ color: IC.forge }}>Capabilities</p>
            <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight" style={{ fontFamily: "'Space Grotesk', system-ui" }}>
              Manufacturing Capabilities
            </h1>
            <p className="text-zinc-400 max-w-2xl mt-4 leading-relaxed">
              Six production units equipped with modern CNC centres, fabrication lines, assembly facilities and an in-house quality lab. From prototype to volume production.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Capabilities list */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="space-y-6">
          {CAPABILITIES.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="border-2 border-zinc-200 hover:border-zinc-900 transition-colors"
            >
              <div className="md:flex">
                <div className="p-6 md:flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 border-2 border-zinc-900 flex items-center justify-center shrink-0">
                      <cap.icon className="w-4 h-4 text-zinc-900" />
                    </div>
                    <h2 className="text-lg font-bold text-zinc-900" style={{ fontFamily: "'Space Grotesk', system-ui" }}>{cap.title}</h2>
                  </div>
                  <p className="text-zinc-600 text-sm leading-relaxed">{cap.desc}</p>
                </div>
                <div className="md:w-72 shrink-0 border-t-2 md:border-t-0 md:border-l-2 border-zinc-200 p-6 bg-zinc-50">
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400 mb-3">Key Specs</p>
                  <ul className="space-y-2">
                    {cap.specs.map((s) => (
                      <li key={s} className="font-mono text-xs text-zinc-700 flex items-start gap-2">
                        <span className="mt-1 w-1.5 h-1.5 shrink-0" style={{ background: IC.forge }} />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <p className="text-[10px] text-zinc-400 font-mono mt-6">All capabilities, specifications and equipment details are fictional for this demonstration.</p>
      </section>

      {/* CTA */}
      <section className="border-t-2 border-zinc-900 bg-zinc-50 py-14">
        <div className="max-w-7xl mx-auto px-4 md:flex md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-bold text-zinc-900" style={{ fontFamily: "'Space Grotesk', system-ui" }}>
              Have a custom manufacturing requirement?
            </h2>
            <p className="text-zinc-500 text-sm mt-1 max-w-lg">
              Share your specifications and our engineering team will evaluate feasibility and provide a quotation.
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
        <p className="max-w-7xl mx-auto px-4 text-[10px] text-zinc-400 font-mono mt-3">This is a demo. No real quotation will be generated.</p>
      </section>
    </div>
  );
}

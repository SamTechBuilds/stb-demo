import { motion } from 'framer-motion';
import { Target, Eye, Building2, ShieldCheck, Award, Users } from 'lucide-react';

const IC = { forge: '#E8540C', carbon: '#0C0C0C' } as const;

const TIMELINE = [
  { year: '2001', text: 'Founded as a small-scale machining workshop in Coimbatore.' },
  { year: '2006', text: 'Expanded to CNC manufacturing with the first 5-axis milling centre.' },
  { year: '2011', text: 'Commissioned a dedicated assembly and testing facility.' },
  { year: '2015', text: 'ISO 9001:2015 certification achieved across all production units.' },
  { year: '2019', text: 'Opened a second manufacturing plant for electrical component assembly.' },
  { year: '2024', text: 'Serving 120+ active B2B clients across six industrial sectors.' },
];

const LEADERSHIP = [
  { name: 'Ramesh Sundaram', role: 'Managing Director', exp: '28 years in industrial manufacturing' },
  { name: 'Priya Venkatesh', role: 'Head of Engineering', exp: 'MTech, IIT Madras — precision machining' },
  { name: 'Karthik Rajan', role: 'Operations Director', exp: 'Supply chain and lean manufacturing' },
  { name: 'Meena Balakrishnan', role: 'Quality Assurance Lead', exp: 'ISO auditor, 15 years in metrology' },
];

const CERTS = [
  'ISO 9001:2015 Quality Management',
  'CE Marking (applicable products)',
  'BIS Certification (ISI Mark)',
  'ASME Standards Compliance',
  'NABL Accredited Test Lab',
  'Zero Defect Zero Effect (ZED)',
];

export function AboutPage() {
  return (
    <div>
      {/* Header */}
      <section style={{ background: IC.carbon }} className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
            <p className="font-mono text-xs tracking-[0.3em] uppercase mb-3" style={{ color: IC.forge }}>About</p>
            <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight" style={{ fontFamily: "'Space Grotesk', system-ui" }}>
              Engineering precision since 2001
            </h1>
            <p className="text-zinc-400 max-w-2xl mt-4 leading-relaxed">
              IndustryConnect is a manufacturing and industrial solutions company headquartered in Coimbatore, Tamil Nadu. We design, manufacture and supply machinery, motors, electrical systems and fabrication equipment to industrial buyers across India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-6">
        {[
          { icon: Target, title: 'Our Mission', text: 'To deliver reliable, precision-engineered industrial equipment that meets exact specifications, with consistent quality and dependable delivery timelines.' },
          { icon: Eye, title: 'Our Vision', text: 'To be the preferred manufacturing partner for mid-to-large industrial enterprises in India, recognised for engineering depth, responsive service and long-term reliability.' },
        ].map((item) => (
          <div key={item.title} className="border-2 border-zinc-200 p-6">
            <item.icon className="w-5 h-5 mb-3" style={{ color: IC.forge }} />
            <h2 className="text-lg font-bold text-zinc-900 mb-2" style={{ fontFamily: "'Space Grotesk', system-ui" }}>{item.title}</h2>
            <p className="text-zinc-600 leading-relaxed text-sm">{item.text}</p>
          </div>
        ))}
      </section>

      {/* Timeline */}
      <section className="border-t-2 border-zinc-900 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 py-14">
          <h2 className="text-xl font-bold text-zinc-900 mb-8" style={{ fontFamily: "'Space Grotesk', system-ui" }}>Company Timeline</h2>
          <div className="border-2 border-zinc-900">
            {TIMELINE.map((item, i) => (
              <div key={i} className={`grid grid-cols-[100px_1fr] ${i > 0 ? 'border-t-2 border-zinc-200' : ''}`}>
                <div className="p-4 font-mono text-sm font-bold border-r-2 border-zinc-200" style={{ color: IC.forge }}>
                  {item.year}
                </div>
                <div className="p-4 text-sm text-zinc-700">{item.text}</div>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-zinc-400 font-mono mt-4">All dates, events and milestones are fictional for this demonstration.</p>
        </div>
      </section>

      {/* Infrastructure */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400 mb-2">Facilities</p>
        <h2 className="text-xl font-bold text-zinc-900 mb-2" style={{ fontFamily: "'Space Grotesk', system-ui" }}>Manufacturing Infrastructure</h2>
        <p className="text-zinc-500 text-sm mb-8">Six production units totalling 80,000+ sq ft</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: Building2, title: 'CNC Machining Centre', desc: '12 CNC machines including 5-axis milling, turning centres and EDM.' },
            { icon: ShieldCheck, title: 'Metrology Lab', desc: 'CMM, surface profilers and hardness testers for in-house quality verification.' },
            { icon: Users, title: 'Assembly & Testing', desc: 'Dedicated assembly lines with functional and endurance testing rigs.' },
            { icon: Award, title: 'Sheet Metal & Fabrication', desc: 'Laser cutting, press brakes and MIG/TIG welding for structural components.' },
            { icon: Building2, title: 'Electrical Assembly', desc: 'Panel building, motor winding and electrical testing up to 11kV.' },
            { icon: ShieldCheck, title: 'Warehouse & Logistics', desc: 'Climate-controlled spares storage and dispatch hub with pan-India shipping.' },
          ].map((item) => (
            <div key={item.title} className="border-2 border-zinc-200 p-5 hover:border-zinc-900 transition-colors">
              <div className="w-9 h-9 border-2 border-zinc-900 flex items-center justify-center mb-3">
                <item.icon className="w-4 h-4 text-zinc-900" />
              </div>
              <p className="font-semibold text-zinc-900 text-sm mb-1" style={{ fontFamily: "'Space Grotesk', system-ui" }}>{item.title}</p>
              <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-zinc-400 font-mono mt-4">Infrastructure details are fictional and for demonstration purposes.</p>
      </section>

      {/* Leadership */}
      <section style={{ background: IC.carbon }} className="py-14">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl font-bold text-white mb-8" style={{ fontFamily: "'Space Grotesk', system-ui" }}>Leadership Team</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LEADERSHIP.map((p) => (
              <div key={p.name} className="border-2 border-zinc-700 p-5">
                <div className="w-11 h-11 border-2 border-zinc-600 flex items-center justify-center text-white font-bold font-mono text-sm mb-3">
                  {p.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <p className="text-white font-semibold text-sm" style={{ fontFamily: "'Space Grotesk', system-ui" }}>{p.name}</p>
                <p className="text-xs mt-0.5 font-mono" style={{ color: IC.forge }}>{p.role}</p>
                <p className="text-zinc-500 text-xs mt-1">{p.exp}</p>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-zinc-600 font-mono mt-6">All names and roles are fictional.</p>
        </div>
      </section>

      {/* Certifications */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400 mb-2">Compliance</p>
        <h2 className="text-xl font-bold text-zinc-900 mb-6" style={{ fontFamily: "'Space Grotesk', system-ui" }}>Certifications & Standards</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {CERTS.map((c) => (
            <div key={c} className="flex items-center gap-3 border-2 border-zinc-200 px-4 py-3">
              <ShieldCheck className="w-4 h-4 shrink-0" style={{ color: IC.forge }} />
              <p className="text-sm text-zinc-700">{c}</p>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-zinc-400 font-mono mt-4">All certifications listed are fictional for this demonstration.</p>
      </section>
    </div>
  );
}

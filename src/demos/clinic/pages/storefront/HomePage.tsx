import { Link } from 'react-router-dom';
import { HeartPulse, Baby, Bone, Sparkles, Stethoscope, Eye, ShieldCheck, Clock, Users } from 'lucide-react';
import { DEPARTMENTS, DOCTORS } from '@/demos/clinic/data';
import { CF } from '@/demos/clinic/layouts/StorefrontLayout';

const ICONS: Record<string, typeof HeartPulse> = { HeartPulse, Baby, Bone, Sparkles, Stethoscope, Eye };

export function HomePage() {
  const featuredDoctors = DOCTORS.slice(0, 3);

  return (
    <div>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-16 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-5">Care that feels personal, from people who listen.</h1>
          <p className="opacity-70 max-w-md mb-8 text-lg">Book a visit with a doctor who takes time to understand you — across six departments, with same-week availability.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/clinic/doctors" className="px-6 py-3 rounded-full text-sm font-semibold text-white" style={{ backgroundColor: CF.teal }}>Find a Doctor</Link>
            <Link to="/clinic/departments" className="px-6 py-3 rounded-full text-sm font-semibold border" style={{ borderColor: CF.teal, color: CF.teal }}>Browse Departments</Link>
          </div>
        </div>
        <div className="aspect-[4/3] rounded-3xl overflow-hidden" style={{ backgroundColor: CF.tealLight }}>
          <img src="https://images.unsplash.com/photo-1645066928295-2506defde470?auto=format&fit=crop&w=640&q=80" alt="Modern clinic consultation room" className="w-full h-full object-cover" />
        </div>
      </section>

      <section className="border-y" style={{ borderColor: CF.line, backgroundColor: CF.card }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { icon: ShieldCheck, label: 'Board-certified physicians across every department' },
            { icon: Clock, label: 'Same-week appointments, most visits confirmed within hours' },
            { icon: Users, label: 'Family-friendly care for every age, from infants to seniors' },
          ].map((f) => (
            <div key={f.label} className="flex items-start gap-3">
              <f.icon className="w-6 h-6 shrink-0" style={{ color: CF.teal }} />
              <p className="text-sm opacity-80">{f.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl font-bold mb-8 text-center">Our Departments</h2>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
          {DEPARTMENTS.map((d) => {
            const Icon = ICONS[d.icon] ?? Stethoscope;
            return (
              <Link key={d.id} to={`/clinic/doctors?department=${d.id}`} className="p-6 rounded-2xl border hover:shadow-md transition-shadow" style={{ borderColor: CF.line, backgroundColor: CF.card }}>
                <span className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: CF.tealLight, color: CF.teal }}><Icon className="w-5 h-5" /></span>
                <p className="font-semibold mb-1">{d.name}</p>
                <p className="text-sm opacity-60">{d.description}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-2xl font-bold">Meet a Few of Our Doctors</h2>
          <Link to="/clinic/doctors" className="text-sm font-medium" style={{ color: CF.teal }}>View All →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {featuredDoctors.map((doc) => (
            <Link key={doc.id} to={`/clinic/doctor/${doc.slug}`} className="rounded-2xl overflow-hidden border hover:shadow-md transition-shadow" style={{ borderColor: CF.line, backgroundColor: CF.card }}>
              <img src={doc.image} alt={doc.name} className="w-full aspect-square object-cover" />
              <div className="p-4">
                <p className="font-semibold">{doc.name}</p>
                <p className="text-sm opacity-60">{doc.specialty}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

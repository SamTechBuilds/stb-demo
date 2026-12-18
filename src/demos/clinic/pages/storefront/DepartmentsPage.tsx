import { Link } from 'react-router-dom';
import { HeartPulse, Baby, Bone, Sparkles, Stethoscope, Eye } from 'lucide-react';
import { DEPARTMENTS, DOCTORS } from '@/demos/clinic/data';
import { CF } from '@/demos/clinic/layouts/StorefrontLayout';

const ICONS: Record<string, typeof HeartPulse> = { HeartPulse, Baby, Bone, Sparkles, Stethoscope, Eye };

export function DepartmentsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold mb-2">Departments</h1>
      <p className="opacity-60 mb-10">Six specialties, staffed by physicians who take the time to explain what's next.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {DEPARTMENTS.map((d) => {
          const Icon = ICONS[d.icon] ?? Stethoscope;
          const count = DOCTORS.filter((doc) => doc.departmentId === d.id).length;
          return (
            <Link key={d.id} to={`/clinic/doctors?department=${d.id}`} className="p-7 rounded-2xl border hover:shadow-md transition-shadow flex gap-5" style={{ borderColor: CF.line, backgroundColor: CF.card }}>
              <span className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: CF.tealLight, color: CF.teal }}><Icon className="w-6 h-6" /></span>
              <div>
                <p className="font-semibold text-lg mb-1">{d.name}</p>
                <p className="text-sm opacity-60 mb-2">{d.description}</p>
                <p className="text-xs font-medium" style={{ color: CF.teal }}>{count} doctor{count !== 1 ? 's' : ''} available</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

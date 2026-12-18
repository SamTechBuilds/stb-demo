import { useSearchParams, Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { DEPARTMENTS, DOCTORS } from '@/demos/clinic/data';
import { CF } from '@/demos/clinic/layouts/StorefrontLayout';

export function DoctorsPage() {
  const [params, setParams] = useSearchParams();
  const department = params.get('department') ?? '';
  const filtered = department ? DOCTORS.filter((d) => d.departmentId === department) : DOCTORS;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold mb-6">Find a Doctor</h1>
      <div className="flex flex-wrap gap-2 mb-10">
        <button onClick={() => setParams({})} className="text-sm px-4 py-1.5 rounded-full border" style={!department ? { backgroundColor: CF.teal, color: '#fff', borderColor: CF.teal } : { borderColor: CF.line }}>All Departments</button>
        {DEPARTMENTS.map((d) => (
          <button key={d.id} onClick={() => setParams({ department: d.id })} className="text-sm px-4 py-1.5 rounded-full border" style={department === d.id ? { backgroundColor: CF.teal, color: '#fff', borderColor: CF.teal } : { borderColor: CF.line }}>{d.name}</button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((doc) => (
          <Link key={doc.id} to={`/clinic/doctor/${doc.slug}`} className="rounded-2xl overflow-hidden border hover:shadow-md transition-shadow" style={{ borderColor: CF.line, backgroundColor: CF.card }}>
            <img src={doc.image} alt={doc.name} className="w-full aspect-square object-cover" />
            <div className="p-4">
              <p className="font-semibold">{doc.name}</p>
              <p className="text-sm opacity-60 mb-2">{doc.specialty}</p>
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1" style={{ color: CF.teal }}><Star className="w-3.5 h-3.5 fill-current" /> {doc.rating}</span>
                <span className="opacity-60">{doc.experienceYears} yrs exp.</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
      {filtered.length === 0 && <p className="opacity-60 text-center py-12">No doctors found in this department.</p>}
    </div>
  );
}

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from 'recharts';
import { useStore } from '@/demos/professional/hooks/useStore';
import { formatDateTime } from '@/shared/utils/format';

export function DashboardPage() {
  const { leads, services, caseStudies } = useStore();
  const qualified = leads.filter((l) => l.status === 'qualified' || l.status === 'closed').length;

  const byService = services.map((s) => ({ name: s.name.split(' ')[0], leads: leads.filter((l) => l.serviceInterest === s.name).length }));

  const cards = [
    { label: 'Total Leads', value: leads.length },
    { label: 'Qualified / Closed', value: qualified },
    { label: 'Services', value: services.length },
    { label: 'Case Studies', value: caseStudies.length },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold">Overview</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="bg-white rounded-2xl border border-stone-200 p-5">
            <p className="text-xs opacity-60 mb-1">{c.label}</p>
            <p className="text-2xl font-extrabold">{c.value}</p>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-2xl border border-stone-200 p-5">
        <p className="font-semibold mb-4">Leads by service interest</p>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={byService}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" fontSize={12} />
            <YAxis fontSize={12} allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="leads" fill="#1c3fd6" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-white rounded-2xl border border-stone-200 p-5">
        <p className="font-semibold mb-4">Recent leads</p>
        <div className="space-y-3">
          {leads.slice(0, 6).map((l) => (
            <div key={l.id} className="flex justify-between text-sm border-b border-stone-100 pb-2 last:border-0">
              <span>{l.reference} · {l.company}</span>
              <span className="opacity-60">{formatDateTime(l.createdAt)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

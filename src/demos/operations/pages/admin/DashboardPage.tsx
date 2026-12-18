import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from 'recharts';
import { useStore } from '@/demos/operations/hooks/useStore';
import { formatDateTime } from '@/shared/utils/format';

export function DashboardPage() {
  const { tickets, incidents } = useStore();
  const open = tickets.filter((t) => t.status === 'open' || t.status === 'in-progress').length;
  const critical = tickets.filter((t) => t.priority === 'critical' && t.status !== 'resolved' && t.status !== 'closed').length;

  const byPriority = ['low', 'medium', 'high', 'critical'].map((p) => ({ name: p, tickets: tickets.filter((t) => t.priority === p).length }));

  const cards = [
    { label: 'Open Tickets', value: open },
    { label: 'Critical', value: critical },
    { label: 'Active Incidents', value: incidents.filter((i) => i.status !== 'resolved').length },
    { label: 'Total Tickets', value: tickets.length },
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
        <p className="font-semibold mb-4">Tickets by priority</p>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={byPriority}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" fontSize={12} />
            <YAxis fontSize={12} allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="tickets" fill="#06b6d4" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-white rounded-2xl border border-stone-200 p-5">
        <p className="font-semibold mb-4">Recent tickets</p>
        <div className="space-y-3">
          {tickets.slice(0, 6).map((t) => (
            <div key={t.id} className="flex justify-between text-sm border-b border-stone-100 pb-2 last:border-0">
              <span>{t.reference} · {t.subject}</span>
              <span className="opacity-60">{formatDateTime(t.createdAt)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

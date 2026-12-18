import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Building2, FileText, DollarSign, Users } from 'lucide-react';
import { useStore } from '@/demos/construction/hooks/useStore';
import { TEAM } from '@/demos/construction/data';
import { formatCurrency, formatDate } from '@/shared/utils/format';
import { Card, CardBody, CardHeader, Badge } from '@/shared/ui';

export function DashboardPage() {
  const { projects, quotes } = useStore();
  const activeProjects = projects.filter((p) => p.status === 'in-progress').length;
  const totalValue = projects.reduce((s, p) => s + p.value, 0);
  const bySector = Object.entries(projects.reduce<Record<string, number>>((a, p) => { a[p.sector] = (a[p.sector] ?? 0) + 1; return a; }, {})).map(([name, value]) => ({ name, value }));
  const recent = [...quotes].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Projects', value: activeProjects.toString(), icon: Building2, color: 'bg-orange-50 text-orange-700' },
          { label: 'Total Project Value', value: formatCurrency(totalValue), icon: DollarSign, color: 'bg-emerald-50 text-emerald-700' },
          { label: 'New Quote Requests', value: quotes.filter((q) => q.status === 'new').length.toString(), icon: FileText, color: 'bg-stone-100 text-stone-700' },
          { label: 'Team Members', value: TEAM.length.toString(), icon: Users, color: 'bg-blue-50 text-blue-700' },
        ].map((k) => (
          <Card key={k.label}><CardBody className="flex items-start justify-between">
            <div><p className="text-xs text-stone-500 mb-1">{k.label}</p><p className="text-2xl font-bold text-stone-900">{k.value}</p></div>
            <div className={`w-10 h-10 rounded-lg ${k.color} flex items-center justify-center`}><k.icon className="w-5 h-5" /></div>
          </CardBody></Card>
        ))}
      </div>

      <Card>
        <CardHeader><h3 className="text-sm font-semibold text-stone-900">Projects by Sector</h3></CardHeader>
        <CardBody>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={bySector}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7E2D8" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#A8A196" />
              <YAxis tick={{ fontSize: 12 }} stroke="#A8A196" allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#d85d2a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>

      <Card>
        <CardHeader><h3 className="text-sm font-semibold text-stone-900">Recent Quote Requests</h3></CardHeader>
        <CardBody className="space-y-3">
          {recent.map((q) => (
            <div key={q.id} className="flex items-center justify-between border-b border-stone-100 pb-3 last:border-0 last:pb-0">
              <div><p className="font-medium text-sm">{q.contactName} — {q.companyName}</p><p className="text-xs text-stone-400">{formatDate(q.createdAt)} · {q.projectType}</p></div>
              <Badge variant={q.status === 'closed' ? 'success' : q.status === 'quoted' ? 'info' : 'warning'}>{q.status}</Badge>
            </div>
          ))}
          {recent.length === 0 && <p className="text-sm text-stone-400">No quote requests yet.</p>}
        </CardBody>
      </Card>
    </div>
  );
}

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, Film, DollarSign, MessageSquare } from 'lucide-react';
import { useStore } from '@/demos/training/hooks/useStore';
import { formatCurrency, formatDate } from '@/shared/utils/format';
import { Card, CardBody, CardHeader, Badge } from '@/shared/ui';

export function DashboardPage() {
  const { enrollments, classes, enquiries } = useStore();
  const activeEnrollments = enrollments.filter((e) => e.status === 'active').length;
  const revenue = enrollments.reduce((s, e) => s + (classes.find((c) => c.id === e.classId)?.price ?? 0), 0);
  const byCategory = Object.entries(classes.reduce<Record<string, number>>((a, c) => { a[c.category] = (a[c.category] ?? 0) + 1; return a; }, {})).map(([name, value]) => ({ name, value }));
  const recent = [...enrollments].sort((a, b) => new Date(b.enrolledAt).getTime() - new Date(a.enrolledAt).getTime()).slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Students', value: activeEnrollments.toString(), icon: Users, color: 'bg-amber-50 text-amber-700' },
          { label: 'Total Revenue', value: formatCurrency(revenue), icon: DollarSign, color: 'bg-emerald-50 text-emerald-700' },
          { label: 'Classes Published', value: classes.length.toString(), icon: Film, color: 'bg-stone-100 text-stone-700' },
          { label: 'New Enquiries', value: enquiries.filter((e) => e.status === 'new').length.toString(), icon: MessageSquare, color: 'bg-blue-50 text-blue-700' },
        ].map((k) => (
          <Card key={k.label}><CardBody className="flex items-start justify-between">
            <div><p className="text-xs text-stone-500 mb-1">{k.label}</p><p className="text-2xl font-bold text-stone-900">{k.value}</p></div>
            <div className={`w-10 h-10 rounded-lg ${k.color} flex items-center justify-center`}><k.icon className="w-5 h-5" /></div>
          </CardBody></Card>
        ))}
      </div>

      <Card>
        <CardHeader><h3 className="text-sm font-semibold text-stone-900">Classes by Category</h3></CardHeader>
        <CardBody>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={byCategory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7E2D8" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#A8A196" />
              <YAxis tick={{ fontSize: 12 }} stroke="#A8A196" allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#c9a15a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>

      <Card>
        <CardHeader><h3 className="text-sm font-semibold text-stone-900">Recent Enrollments</h3></CardHeader>
        <CardBody className="space-y-3">
          {recent.map((e) => (
            <div key={e.id} className="flex items-center justify-between border-b border-stone-100 pb-3 last:border-0 last:pb-0">
              <div><p className="font-medium text-sm">{e.studentName} — {e.classTitle}</p><p className="text-xs text-stone-400">{formatDate(e.enrolledAt)} · {e.progress}% complete</p></div>
              <Badge variant={e.status === 'completed' ? 'success' : 'info'}>{e.status}</Badge>
            </div>
          ))}
          {recent.length === 0 && <p className="text-sm text-stone-400">No enrollments yet.</p>}
        </CardBody>
      </Card>
    </div>
  );
}

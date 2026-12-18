import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ClipboardList, FlaskConical, FileCheck, MessageSquare } from 'lucide-react';
import { useStore } from '@/demos/lab/hooks/useStore';
import { formatDate } from '@/shared/utils/format';
import { Card, CardBody, CardHeader, Badge } from '@/shared/ui';

export function DashboardPage() {
  const { bookings, tests, enquiries } = useStore();
  const scheduled = bookings.filter((b) => b.status === 'scheduled').length;
  const completed = bookings.filter((b) => b.status === 'completed').length;
  const byTest = Object.entries(bookings.reduce<Record<string, number>>((a, b) => { a[b.testName] = (a[b.testName] ?? 0) + 1; return a; }, {})).map(([name, value]) => ({ name: name.length > 14 ? name.slice(0, 14) + '…' : name, value }));
  const recent = [...bookings].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Scheduled Bookings', value: scheduled.toString(), icon: ClipboardList, color: 'bg-blue-50 text-blue-700' },
          { label: 'Completed Tests', value: completed.toString(), icon: FileCheck, color: 'bg-emerald-50 text-emerald-700' },
          { label: 'Test Panels', value: tests.length.toString(), icon: FlaskConical, color: 'bg-stone-100 text-stone-700' },
          { label: 'New Enquiries', value: enquiries.filter((e) => e.status === 'new').length.toString(), icon: MessageSquare, color: 'bg-amber-50 text-amber-700' },
        ].map((k) => (
          <Card key={k.label}><CardBody className="flex items-start justify-between">
            <div><p className="text-xs text-stone-500 mb-1">{k.label}</p><p className="text-2xl font-bold text-stone-900">{k.value}</p></div>
            <div className={`w-10 h-10 rounded-lg ${k.color} flex items-center justify-center`}><k.icon className="w-5 h-5" /></div>
          </CardBody></Card>
        ))}
      </div>

      <Card>
        <CardHeader><h3 className="text-sm font-semibold text-stone-900">Bookings by Test</h3></CardHeader>
        <CardBody>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={byTest}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7E2D8" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#A8A196" />
              <YAxis tick={{ fontSize: 12 }} stroke="#A8A196" allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#1557c0" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>

      <Card>
        <CardHeader><h3 className="text-sm font-semibold text-stone-900">Recent Bookings</h3></CardHeader>
        <CardBody className="space-y-3">
          {recent.map((b) => (
            <div key={b.id} className="flex items-center justify-between border-b border-stone-100 pb-3 last:border-0 last:pb-0">
              <div><p className="font-medium text-sm">{b.patientName} — {b.testName}</p><p className="text-xs text-stone-400">{formatDate(b.preferredDate)} · {b.locationName}</p></div>
              <Badge variant={b.status === 'completed' ? 'success' : b.status === 'cancelled' ? 'danger' : 'info'}>{b.status}</Badge>
            </div>
          ))}
          {recent.length === 0 && <p className="text-sm text-stone-400">No bookings yet.</p>}
        </CardBody>
      </Card>
    </div>
  );
}

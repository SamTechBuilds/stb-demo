import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CalendarCheck, Stethoscope, Clock, MessageSquare } from 'lucide-react';
import { useStore } from '@/demos/clinic/hooks/useStore';
import { formatDate } from '@/shared/utils/format';
import { Card, CardBody, CardHeader, Badge } from '@/shared/ui';

export function DashboardPage() {
  const { appointments, doctors, enquiries } = useStore();
  const pending = appointments.filter((a) => a.status === 'requested').length;
  const confirmed = appointments.filter((a) => a.status === 'confirmed').length;
  const byDept = Object.entries(appointments.reduce<Record<string, number>>((a, apt) => { a[apt.departmentName] = (a[apt.departmentName] ?? 0) + 1; return a; }, {})).map(([name, value]) => ({ name, value }));
  const recent = [...appointments].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Pending Requests', value: pending.toString(), icon: Clock, color: 'bg-amber-50 text-amber-700' },
          { label: 'Confirmed Visits', value: confirmed.toString(), icon: CalendarCheck, color: 'bg-emerald-50 text-emerald-700' },
          { label: 'Active Doctors', value: doctors.length.toString(), icon: Stethoscope, color: 'bg-teal-50 text-teal-700' },
          { label: 'New Enquiries', value: enquiries.filter((e) => e.status === 'new').length.toString(), icon: MessageSquare, color: 'bg-blue-50 text-blue-700' },
        ].map((k) => (
          <Card key={k.label}><CardBody className="flex items-start justify-between">
            <div><p className="text-xs text-stone-500 mb-1">{k.label}</p><p className="text-2xl font-bold text-stone-900">{k.value}</p></div>
            <div className={`w-10 h-10 rounded-lg ${k.color} flex items-center justify-center`}><k.icon className="w-5 h-5" /></div>
          </CardBody></Card>
        ))}
      </div>

      <Card>
        <CardHeader><h3 className="text-sm font-semibold text-stone-900">Appointments by Department</h3></CardHeader>
        <CardBody>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={byDept}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7E2D8" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#A8A196" />
              <YAxis tick={{ fontSize: 12 }} stroke="#A8A196" allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#1d6f64" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>

      <Card>
        <CardHeader><h3 className="text-sm font-semibold text-stone-900">Recent Appointment Requests</h3></CardHeader>
        <CardBody className="space-y-3">
          {recent.map((a) => (
            <div key={a.id} className="flex items-center justify-between border-b border-stone-100 pb-3 last:border-0 last:pb-0">
              <div><p className="font-medium text-sm">{a.patientName} — {a.doctorName}</p><p className="text-xs text-stone-400">{formatDate(a.preferredDate)} · {a.preferredTime}</p></div>
              <Badge variant={a.status === 'confirmed' ? 'success' : a.status === 'cancelled' ? 'danger' : a.status === 'completed' ? 'info' : 'warning'}>{a.status}</Badge>
            </div>
          ))}
          {recent.length === 0 && <p className="text-sm text-stone-400">No appointments yet.</p>}
        </CardBody>
      </Card>
    </div>
  );
}

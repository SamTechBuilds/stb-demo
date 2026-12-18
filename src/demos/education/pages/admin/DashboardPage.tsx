import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, BookOpen, FileCheck, MessageSquare } from 'lucide-react';
import { useStore } from '@/demos/education/hooks/useStore';
import { formatDate } from '@/shared/utils/format';
import { Card, CardBody, CardHeader, Badge } from '@/shared/ui';

export function DashboardPage() {
  const { enrollments, courses, submissions, enquiries } = useStore();
  const activeEnrollments = enrollments.filter((e) => e.status === 'active').length;
  const pendingSubmissions = submissions.filter((s) => s.status === 'submitted').length;
  const bySubject = Object.entries(courses.reduce<Record<string, number>>((a, c) => { a[c.subject] = (a[c.subject] ?? 0) + 1; return a; }, {})).map(([name, value]) => ({ name, value }));
  const recent = [...enrollments].sort((a, b) => new Date(b.enrolledAt).getTime() - new Date(a.enrolledAt).getTime()).slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Enrollments', value: activeEnrollments.toString(), icon: Users, color: 'bg-indigo-50 text-indigo-700' },
          { label: 'Courses Offered', value: courses.length.toString(), icon: BookOpen, color: 'bg-amber-50 text-amber-700' },
          { label: 'Pending Submissions', value: pendingSubmissions.toString(), icon: FileCheck, color: 'bg-stone-100 text-stone-700' },
          { label: 'New Enquiries', value: enquiries.filter((e) => e.status === 'new').length.toString(), icon: MessageSquare, color: 'bg-blue-50 text-blue-700' },
        ].map((k) => (
          <Card key={k.label}><CardBody className="flex items-start justify-between">
            <div><p className="text-xs text-stone-500 mb-1">{k.label}</p><p className="text-2xl font-bold text-stone-900">{k.value}</p></div>
            <div className={`w-10 h-10 rounded-lg ${k.color} flex items-center justify-center`}><k.icon className="w-5 h-5" /></div>
          </CardBody></Card>
        ))}
      </div>

      <Card>
        <CardHeader><h3 className="text-sm font-semibold text-stone-900">Courses by Subject</h3></CardHeader>
        <CardBody>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={bySubject}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7E2D8" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#A8A196" />
              <YAxis tick={{ fontSize: 12 }} stroke="#A8A196" allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#4338ca" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>

      <Card>
        <CardHeader><h3 className="text-sm font-semibold text-stone-900">Recent Enrollments</h3></CardHeader>
        <CardBody className="space-y-3">
          {recent.map((e) => (
            <div key={e.id} className="flex items-center justify-between border-b border-stone-100 pb-3 last:border-0 last:pb-0">
              <div><p className="font-medium text-sm">{e.studentName} — {e.courseTitle}</p><p className="text-xs text-stone-400">{formatDate(e.enrolledAt)} · {e.progress}% complete</p></div>
              <Badge variant={e.status === 'completed' ? 'success' : e.status === 'withdrawn' ? 'danger' : 'info'}>{e.status}</Badge>
            </div>
          ))}
          {recent.length === 0 && <p className="text-sm text-stone-400">No enrollments yet.</p>}
        </CardBody>
      </Card>
    </div>
  );
}

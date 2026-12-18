import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Home, Mail, DollarSign, Users } from 'lucide-react';
import { useStore } from '@/demos/real-estate/hooks/useStore';
import { AGENTS } from '@/demos/real-estate/data';
import { formatCurrency, formatDate } from '@/shared/utils/format';
import { Card, CardBody, CardHeader, Badge } from '@/shared/ui';

export function DashboardPage() {
  const { properties, inquiries } = useStore();
  const activeListings = properties.filter((p) => p.status === 'for-sale' || p.status === 'for-rent').length;
  const totalValue = properties.filter((p) => p.status === 'for-sale').reduce((s, p) => s + p.price, 0);
  const byType = Object.entries(properties.reduce<Record<string, number>>((a, p) => { a[p.type] = (a[p.type] ?? 0) + 1; return a; }, {})).map(([name, value]) => ({ name, value }));
  const recent = [...inquiries].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Listings', value: activeListings.toString(), icon: Home, color: 'bg-stone-100 text-stone-700' },
          { label: 'Total Listed Value', value: formatCurrency(totalValue), icon: DollarSign, color: 'bg-emerald-50 text-emerald-700' },
          { label: 'New Inquiries', value: inquiries.filter((i) => i.status === 'new').length.toString(), icon: Mail, color: 'bg-amber-50 text-amber-700' },
          { label: 'Agents', value: AGENTS.length.toString(), icon: Users, color: 'bg-blue-50 text-blue-700' },
        ].map((k) => (
          <Card key={k.label}><CardBody className="flex items-start justify-between">
            <div><p className="text-xs text-stone-500 mb-1">{k.label}</p><p className="text-2xl font-bold text-stone-900">{k.value}</p></div>
            <div className={`w-10 h-10 rounded-lg ${k.color} flex items-center justify-center`}><k.icon className="w-5 h-5" /></div>
          </CardBody></Card>
        ))}
      </div>

      <Card>
        <CardHeader><h3 className="text-sm font-semibold text-stone-900">Listings by Property Type</h3></CardHeader>
        <CardBody>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={byType}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7E2D8" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#A8A196" />
              <YAxis tick={{ fontSize: 12 }} stroke="#A8A196" allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#a9865b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>

      <Card>
        <CardHeader><h3 className="text-sm font-semibold text-stone-900">Recent Inquiries</h3></CardHeader>
        <CardBody className="space-y-3">
          {recent.map((i) => (
            <div key={i.id} className="flex items-center justify-between border-b border-stone-100 pb-3 last:border-0 last:pb-0">
              <div><p className="font-medium text-sm">{i.name} — {i.propertyTitle}</p><p className="text-xs text-stone-400">{formatDate(i.createdAt)}</p></div>
              <Badge variant={i.status === 'closed' ? 'success' : i.status === 'scheduled' ? 'info' : 'warning'}>{i.status}</Badge>
            </div>
          ))}
          {recent.length === 0 && <p className="text-sm text-stone-400">No inquiries yet.</p>}
        </CardBody>
      </Card>
    </div>
  );
}

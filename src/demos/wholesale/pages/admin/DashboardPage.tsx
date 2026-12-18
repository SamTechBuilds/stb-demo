import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Package, ClipboardList, MessageSquare, AlertTriangle } from 'lucide-react';
import { useStore } from '@/demos/wholesale/hooks/useStore';
import { formatCurrency, formatDate } from '@/shared/utils/format';
import { Card, CardBody, CardHeader, Badge } from '@/shared/ui';

export function DashboardPage() {
  const { products, orders, enquiries } = useStore();

  const lowStock = products.filter((p) => p.status === 'low-stock' || p.status === 'backorder').length;
  const pendingOrders = orders.filter((o) => o.status === 'pending' || o.status === 'confirmed').length;
  const newEnquiries = enquiries.filter((e) => e.status === 'new').length;
  const orderValue = orders.reduce((s, o) => s + o.subtotal, 0);

  const byCategory = Object.entries(
    products.reduce<Record<string, number>>((acc, p) => { acc[p.category] = (acc[p.category] ?? 0) + 1; return acc; }, {}),
  ).map(([name, value]) => ({ name: name.split(' ')[0], value }));

  const recentOrders = [...orders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Order Value', value: formatCurrency(orderValue), icon: ClipboardList, color: 'bg-blue-50 text-blue-700' },
          { label: 'Pending Orders', value: pendingOrders.toString(), icon: ClipboardList, color: 'bg-amber-50 text-amber-700' },
          { label: 'Low Stock / Backorder', value: lowStock.toString(), icon: AlertTriangle, color: 'bg-red-50 text-red-700' },
          { label: 'New Enquiries', value: newEnquiries.toString(), icon: MessageSquare, color: 'bg-emerald-50 text-emerald-700' },
        ].map((k) => (
          <Card key={k.label}><CardBody className="flex items-start justify-between">
            <div><p className="text-xs text-slate-500 mb-1">{k.label}</p><p className="text-2xl font-bold text-slate-900">{k.value}</p></div>
            <div className={`w-10 h-10 rounded-lg ${k.color} flex items-center justify-center`}><k.icon className="w-5 h-5" /></div>
          </CardBody></Card>
        ))}
      </div>

      <Card>
        <CardHeader><h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2"><Package className="w-4 h-4" /> Products by Category</h3></CardHeader>
        <CardBody>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={byCategory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#94A3B8" />
              <YAxis tick={{ fontSize: 12 }} stroke="#94A3B8" allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>

      <Card>
        <CardHeader><h3 className="text-sm font-semibold text-slate-900">Recent Bulk Orders</h3></CardHeader>
        <CardBody className="space-y-3">
          {recentOrders.map((o) => (
            <div key={o.id} className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-0 last:pb-0">
              <div><p className="font-medium text-sm text-slate-900">{o.orderNumber} — {o.companyName}</p><p className="text-xs text-slate-400">{formatDate(o.createdAt)} · {formatCurrency(o.subtotal)}</p></div>
              <Badge variant={o.status === 'shipped' || o.status === 'delivered' ? 'success' : o.status === 'cancelled' ? 'danger' : 'warning'}>{o.status}</Badge>
            </div>
          ))}
        </CardBody>
      </Card>
    </div>
  );
}

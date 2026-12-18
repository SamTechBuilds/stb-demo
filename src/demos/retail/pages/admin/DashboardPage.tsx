import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ShoppingBag, Shirt, TrendingUp, Heart } from 'lucide-react';
import { useStore } from '@/demos/retail/hooks/useStore';
import { formatCurrency, formatDate } from '@/shared/utils/format';
import { Card, CardBody, CardHeader, Badge } from '@/shared/ui';

export function DashboardPage() {
  const { products, orders } = useStore();
  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const soldOut = products.filter((p) => p.status === 'sold-out').length;

  const byCategory = Object.entries(products.reduce<Record<string, number>>((a, p) => { a[p.category] = (a[p.category] ?? 0) + 1; return a; }, {})).map(([name, value]) => ({ name, value }));
  const recent = [...orders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Revenue', value: formatCurrency(revenue), icon: TrendingUp, color: 'bg-emerald-50 text-emerald-700' },
          { label: 'Orders', value: orders.length.toString(), icon: ShoppingBag, color: 'bg-blue-50 text-blue-700' },
          { label: 'Products', value: products.length.toString(), icon: Shirt, color: 'bg-stone-100 text-stone-700' },
          { label: 'Sold Out SKUs', value: soldOut.toString(), icon: Heart, color: 'bg-red-50 text-red-700' },
        ].map((k) => (
          <Card key={k.label}><CardBody className="flex items-start justify-between">
            <div><p className="text-xs text-stone-500 mb-1">{k.label}</p><p className="text-2xl font-bold text-stone-900">{k.value}</p></div>
            <div className={`w-10 h-10 rounded-lg ${k.color} flex items-center justify-center`}><k.icon className="w-5 h-5" /></div>
          </CardBody></Card>
        ))}
      </div>

      <Card>
        <CardHeader><h3 className="text-sm font-semibold text-stone-900">Products by Category</h3></CardHeader>
        <CardBody>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={byCategory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7E2D8" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#A8A196" />
              <YAxis tick={{ fontSize: 12 }} stroke="#A8A196" allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#1d4a3f" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>

      <Card>
        <CardHeader><h3 className="text-sm font-semibold text-stone-900">Recent Orders</h3></CardHeader>
        <CardBody className="space-y-3">
          {recent.map((o) => (
            <div key={o.id} className="flex items-center justify-between border-b border-stone-100 pb-3 last:border-0 last:pb-0">
              <div><p className="font-medium text-sm">{o.orderNumber} — {o.customerName}</p><p className="text-xs text-stone-400">{formatDate(o.createdAt)} · {formatCurrency(o.total)}</p></div>
              <Badge variant={o.status === 'delivered' || o.status === 'shipped' ? 'success' : o.status === 'cancelled' ? 'danger' : 'warning'}>{o.status}</Badge>
            </div>
          ))}
          {recent.length === 0 && <p className="text-sm text-stone-400">No orders yet.</p>}
        </CardBody>
      </Card>
    </div>
  );
}

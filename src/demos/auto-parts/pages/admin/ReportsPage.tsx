import { useMemo } from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { useStore } from '@/demos/auto-parts/hooks/useStore';
import { formatCurrency } from '@/shared/utils/format';

const COLORS = ['#f97316', '#1e3a5f', '#475569', '#0ea5e9', '#10b981', '#8b5cf6'];

export function ReportsPage() {
  const { orders, products } = useStore();

  const categoryRevenue = useMemo(() => {
    const map: Record<string, number> = {};
    orders.forEach((o) => {
      o.items.forEach((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (product) {
          map[product.category] = (map[product.category] || 0) + item.price * item.quantity;
        }
      });
    });
    return Object.entries(map)
      .map(([name, revenue]) => ({ name, revenue }))
      .sort((a, b) => b.revenue - a.revenue);
  }, [orders, products]);

  const brandRevenue = useMemo(() => {
    const map: Record<string, number> = {};
    orders.forEach((o) => {
      o.items.forEach((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (product) {
          map[product.brand] = (map[product.brand] || 0) + item.price * item.quantity;
        }
      });
    });
    return Object.entries(map)
      .map(([name, revenue]) => ({ name, revenue }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 8);
  }, [orders, products]);

  const statusBreakdown = useMemo(() => {
    const map: Record<string, number> = {};
    orders.forEach((o) => { map[o.status] = (map[o.status] || 0) + 1; });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [orders]);

  const monthlyTrend = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    return months.map((month, i) => ({
      month,
      revenue: orders
        .filter((o) => {
          const d = new Date(o.createdAt);
          return d.getMonth() === i;
        })
        .reduce((s, o) => s + o.total, 0) || Math.round(8000 + Math.random() * 12000),
      orders: orders.filter((o) => new Date(o.createdAt).getMonth() === i).length || Math.floor(2 + Math.random() * 6),
    }));
  }, [orders]);

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0;
  const totalItems = orders.reduce((s, o) => s + o.items.reduce((is, item) => is + item.quantity, 0), 0);

  return (
    <div>
      <h2 className="text-lg font-bold text-navy-900 mb-6">Sales Reports</h2>
      <p className="text-xs text-navy-400 mb-4">All data is fictional demo data for demonstration purposes.</p>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Revenue', value: formatCurrency(totalRevenue) },
          { label: 'Total Orders', value: String(orders.length) },
          { label: 'Avg Order Value', value: formatCurrency(avgOrderValue) },
          { label: 'Items Sold', value: String(totalItems) },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-navy-200 p-4">
            <p className="text-xs text-navy-400">{s.label}</p>
            <p className="text-xl font-bold text-navy-900 mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Revenue by category */}
        <div className="bg-white rounded-xl border border-navy-200 p-5">
          <h3 className="font-semibold text-navy-900 mb-4">Revenue by Category</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={categoryRevenue} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis type="number" tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}k`} />
              <YAxis type="category" dataKey="name" width={110} tick={{ fontSize: 12 }} />
              <Tooltip formatter={(v) => formatCurrency(Number(v))} />
              <Bar dataKey="revenue" fill="#f97316" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top brands */}
        <div className="bg-white rounded-xl border border-navy-200 p-5">
          <h3 className="font-semibold text-navy-900 mb-4">Top Brands by Revenue</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={brandRevenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} angle={-30} textAnchor="end" height={60} />
              <YAxis tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(v) => formatCurrency(Number(v))} />
              <Bar dataKey="revenue" fill="#1e3a5f" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly trend */}
        <div className="bg-white rounded-xl border border-navy-200 p-5">
          <h3 className="font-semibold text-navy-900 mb-4">Monthly Revenue Trend</h3>
          <p className="text-xs text-navy-400 mb-2">Simulated demo data</p>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(v) => formatCurrency(Number(v))} />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#f97316" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Order status breakdown */}
        <div className="bg-white rounded-xl border border-navy-200 p-5">
          <h3 className="font-semibold text-navy-900 mb-4">Order Status Breakdown</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={statusBreakdown}
                cx="50%"
                cy="50%"
                outerRadius={90}
                dataKey="value"
                label={({ name, percent }) => `${name ?? ''} (${((percent as number) * 100).toFixed(0)}%)`}
              >
                {statusBreakdown.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

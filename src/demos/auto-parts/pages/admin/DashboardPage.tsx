import { motion } from 'framer-motion';
import {
  DollarSign, ShoppingBag, Users, Package,
  ArrowUpRight, ArrowDownRight,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell,
} from 'recharts';
import { useStore } from '@/demos/auto-parts/hooks/useStore';
import { Card, CardHeader, CardBody, Badge } from '@/shared/ui';
import { formatCurrency, formatDate } from '@/shared/utils/format';

const COLORS = ['#EA580C', '#1E3A5F', '#059669', '#D97706', '#7C3AED', '#EC4899'];

export function DashboardPage() {
  const { orders, products, customers } = useStore();

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const pendingOrders = orders.filter((o) => !['delivered', 'cancelled'].includes(o.status)).length;
  const lowStock = products.filter((p) => p.stock < 15).length;

  // Revenue by day (last 7 days)
  const revenueByDay = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().slice(0, 10);
    const dayLabel = d.toLocaleDateString('en-IN', { weekday: 'short' });
    const dayRevenue = orders
      .filter((o) => o.createdAt.startsWith(dateStr))
      .reduce((s, o) => s + o.total, 0);
    return { day: dayLabel, revenue: dayRevenue };
  });

  // Orders by status
  const statusCounts = orders.reduce<Record<string, number>>((acc, o) => {
    acc[o.status] = (acc[o.status] ?? 0) + 1;
    return acc;
  }, {});
  const statusData = Object.entries(statusCounts).map(([status, count]) => ({
    name: status.charAt(0).toUpperCase() + status.slice(1),
    value: count,
  }));

  // Category sales
  const catSales = products.map((p) => {
    const qty = orders.reduce((s, o) => {
      const item = o.items.find((i) => i.productId === p.id);
      return s + (item?.quantity ?? 0);
    }, 0);
    return { category: p.category, qty, revenue: qty * p.price };
  });
  const catRevenue = Object.entries(
    catSales.reduce<Record<string, number>>((acc, c) => {
      acc[c.category] = (acc[c.category] ?? 0) + c.revenue;
      return acc;
    }, {}),
  ).map(([name, value]) => ({ name: name.split(' ')[0], value }));

  const recentOrders = [...orders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <div className="space-y-6">
      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: formatCurrency(totalRevenue), icon: DollarSign, change: '+12.5%', up: true, color: 'bg-accent-50 text-accent-600' },
          { label: 'Total Orders', value: orders.length.toString(), icon: ShoppingBag, change: '+8.2%', up: true, color: 'bg-blue-50 text-blue-600' },
          { label: 'Customers', value: customers.length.toString(), icon: Users, change: '+5.1%', up: true, color: 'bg-emerald-50 text-emerald-600' },
          { label: 'Low Stock Items', value: lowStock.toString(), icon: Package, change: lowStock > 3 ? 'Needs attention' : 'OK', up: false, color: 'bg-amber-50 text-amber-600' },
        ].map((kpi) => (
          <motion.div key={kpi.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <Card>
              <CardBody className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-navy-500 mb-1">{kpi.label}</p>
                  <p className="text-2xl font-bold text-navy-900">{kpi.value}</p>
                  <p className={`text-xs mt-1 flex items-center gap-0.5 ${kpi.up ? 'text-emerald-600' : 'text-amber-600'}`}>
                    {kpi.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {kpi.change}
                  </p>
                </div>
                <div className={`w-10 h-10 rounded-lg ${kpi.color} flex items-center justify-center`}>
                  <kpi.icon className="w-5 h-5" />
                </div>
              </CardBody>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><h3 className="text-sm font-semibold text-navy-900">Revenue (Last 7 Days)</h3></CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={revenueByDay}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="#94A3B8" />
                <YAxis tick={{ fontSize: 12 }} stroke="#94A3B8" />
                <Tooltip formatter={(v) => formatCurrency(Number(v))} />
                <Bar dataKey="revenue" fill="#EA580C" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        <Card>
          <CardHeader><h3 className="text-sm font-semibold text-navy-900">Orders by Status</h3></CardHeader>
          <CardBody className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {statusData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>

      {/* Category revenue + Recent orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><h3 className="text-sm font-semibold text-navy-900">Revenue by Category</h3></CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={catRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#94A3B8" />
                <YAxis tick={{ fontSize: 12 }} stroke="#94A3B8" />
                <Tooltip formatter={(v) => formatCurrency(Number(v))} />
                <Line type="monotone" dataKey="value" stroke="#EA580C" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        <Card>
          <CardHeader className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-navy-900">Recent Orders</h3>
            <Badge>{pendingOrders} pending</Badge>
          </CardHeader>
          <CardBody className="p-0">
            <div className="divide-y divide-navy-100">
              {recentOrders.map((order) => (
                <div key={order.id} className="px-5 py-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-navy-900">{order.id}</p>
                    <p className="text-xs text-navy-400">{order.customerName} — {formatDate(order.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-navy-900">{formatCurrency(order.total)}</p>
                    <Badge
                      variant={
                        order.status === 'delivered' ? 'success' :
                        order.status === 'cancelled' ? 'danger' : 'warning'
                      }
                    >
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>

      <p className="text-xs text-navy-400 text-center">
        All dashboard data is fictional demo data. Charts reflect sample seed orders.
      </p>
    </div>
  );
}

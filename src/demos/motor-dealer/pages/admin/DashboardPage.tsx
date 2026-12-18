import { Car, CalendarCheck, MessageSquare } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { useStore } from '@/demos/motor-dealer/hooks/useStore';
import { Card, CardHeader, CardBody, Badge } from '@/shared/ui';
import { formatCurrency, formatDate } from '@/shared/utils/format';

const COLORS = ['#b4232f', '#1a1a2e', '#8c8c96', '#d93b47'];

export function DashboardPage() {
  const { vehicles, bookings, enquiries, customers } = useStore();

  const available = vehicles.filter((v) => v.status === 'available').length;
  const reserved = vehicles.filter((v) => v.status === 'reserved').length;
  const sold = vehicles.filter((v) => v.status === 'sold').length;
  const inventoryValue = vehicles.filter((v) => v.status !== 'sold').reduce((s, v) => s + v.price, 0);
  const pendingBookings = bookings.filter((b) => b.status === 'requested').length;
  const newEnquiries = enquiries.filter((e) => e.status === 'new').length;

  const byCategory = Object.entries(
    vehicles.reduce<Record<string, number>>((acc, v) => {
      acc[v.category] = (acc[v.category] ?? 0) + 1;
      return acc;
    }, {}),
  ).map(([name, value]) => ({ name, value }));

  const statusData = [
    { name: 'Available', value: available },
    { name: 'Reserved', value: reserved },
    { name: 'Sold', value: sold },
  ];

  const recentBookings = [...bookings].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Inventory Value', value: formatCurrency(inventoryValue), icon: Car, color: 'bg-red-50 text-red-700' },
          { label: 'Vehicles Available', value: `${available} / ${vehicles.length}`, icon: Car, color: 'bg-emerald-50 text-emerald-700' },
          { label: 'Pending Test Drives', value: pendingBookings.toString(), icon: CalendarCheck, color: 'bg-amber-50 text-amber-700' },
          { label: 'New Enquiries', value: newEnquiries.toString(), icon: MessageSquare, color: 'bg-blue-50 text-blue-700' },
        ].map((kpi) => (
          <Card key={kpi.label}>
            <CardBody className="flex items-start justify-between">
              <div>
                <p className="text-xs text-navy-500 mb-1">{kpi.label}</p>
                <p className="text-2xl font-bold text-navy-900">{kpi.value}</p>
              </div>
              <div className={`w-10 h-10 rounded-lg ${kpi.color} flex items-center justify-center`}>
                <kpi.icon className="w-5 h-5" />
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><h3 className="text-sm font-semibold text-navy-900">Inventory by Category</h3></CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={byCategory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#94A3B8" />
                <YAxis tick={{ fontSize: 12 }} stroke="#94A3B8" allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" fill="#b4232f" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        <Card>
          <CardHeader><h3 className="text-sm font-semibold text-navy-900">Vehicle Status</h3></CardHeader>
          <CardBody className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                <Pie data={statusData} cx="50%" cy="46%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                  {statusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={28} iconType="circle" wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-navy-900">Recent Test Drive Requests</h3>
          <Badge>{customers.length} customers</Badge>
        </CardHeader>
        <CardBody className="p-0">
          <div className="divide-y divide-navy-100">
            {recentBookings.length === 0 && (
              <p className="px-5 py-6 text-sm text-navy-400 text-center">No test drive requests yet.</p>
            )}
            {recentBookings.map((b) => (
              <div key={b.id} className="px-5 py-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-navy-900">{b.vehicleName}</p>
                  <p className="text-xs text-navy-400">{b.name} — {formatDate(b.createdAt)}</p>
                </div>
                <Badge variant={b.status === 'confirmed' ? 'success' : b.status === 'cancelled' ? 'danger' : 'warning'}>
                  {b.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      <p className="text-xs text-navy-400 text-center">
        All dashboard data is fictional demo data.
      </p>
    </div>
  );
}

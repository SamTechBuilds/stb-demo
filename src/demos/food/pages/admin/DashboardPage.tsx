import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from 'recharts';
import { useStore } from '@/demos/food/hooks/useStore';
import { formatCurrency, formatDateTime } from '@/shared/utils/format';

export function DashboardPage() {
  const { orders, restaurants } = useStore();
  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const activeOrders = orders.filter((o) => o.status !== 'delivered' && o.status !== 'cancelled').length;

  const byRestaurant = restaurants.map((r) => ({
    name: r.name.split(' ')[0],
    orders: orders.filter((o) => o.restaurantId === r.id).length,
  }));

  const cards = [
    { label: 'Total Orders', value: orders.length },
    { label: 'Active Orders', value: activeOrders },
    { label: 'Revenue', value: formatCurrency(revenue) },
    { label: 'Restaurants', value: restaurants.length },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold">Overview</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="bg-white rounded-2xl border border-stone-200 p-5">
            <p className="text-xs opacity-60 mb-1">{c.label}</p>
            <p className="text-2xl font-extrabold">{c.value}</p>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-2xl border border-stone-200 p-5">
        <p className="font-semibold mb-4">Orders by restaurant</p>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={byRestaurant}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" fontSize={12} />
            <YAxis fontSize={12} allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="orders" fill="#e2341a" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-white rounded-2xl border border-stone-200 p-5">
        <p className="font-semibold mb-4">Recent orders</p>
        <div className="space-y-3">
          {orders.slice(0, 6).map((o) => (
            <div key={o.id} className="flex justify-between text-sm border-b border-stone-100 pb-2 last:border-0">
              <span>{o.reference} · {o.restaurantName}</span>
              <span className="opacity-60">{formatDateTime(o.createdAt)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

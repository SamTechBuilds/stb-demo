import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from 'recharts';
import { useStore } from '@/demos/hospitality/hooks/useStore';
import { formatDateTime } from '@/shared/utils/format';

export function DashboardPage() {
  const { bookings, hotels } = useStore();
  const revenue = bookings.reduce((s, b) => s + b.total, 0);
  const confirmed = bookings.filter((b) => b.status === 'confirmed').length;

  const byHotel = hotels.map((h) => ({ name: h.name.split(' ')[0], bookings: bookings.filter((b) => b.hotelId === h.id).length }));

  const cards = [
    { label: 'Total Bookings', value: bookings.length },
    { label: 'Confirmed', value: confirmed },
    { label: 'Revenue', value: `$${revenue.toLocaleString()}` },
    { label: 'Hotels', value: hotels.length },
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
        <p className="font-semibold mb-4">Bookings by hotel</p>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={byHotel}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" fontSize={12} />
            <YAxis fontSize={12} allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="bookings" fill="#b08d57" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-white rounded-2xl border border-stone-200 p-5">
        <p className="font-semibold mb-4">Recent bookings</p>
        <div className="space-y-3">
          {bookings.slice(0, 6).map((b) => (
            <div key={b.id} className="flex justify-between text-sm border-b border-stone-100 pb-2 last:border-0">
              <span>{b.reference} · {b.hotelName}</span>
              <span className="opacity-60">{formatDateTime(b.createdAt)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

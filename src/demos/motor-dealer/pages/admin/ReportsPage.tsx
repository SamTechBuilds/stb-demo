import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useStore } from '@/demos/motor-dealer/hooks/useStore';
import { Card, CardHeader, CardBody } from '@/shared/ui';
import { formatCurrency } from '@/shared/utils/format';

export function ReportsPage() {
  const { vehicles, bookings } = useStore();

  const salesValue = vehicles.filter((v) => v.status === 'sold').reduce((s, v) => s + v.price, 0);
  const reservedValue = vehicles.filter((v) => v.status === 'reserved').reduce((s, v) => s + v.price, 0);
  const availableValue = vehicles.filter((v) => v.status === 'available').reduce((s, v) => s + v.price, 0);

  const byBrand = Object.entries(
    vehicles.reduce<Record<string, number>>((acc, v) => {
      acc[v.brand] = (acc[v.brand] ?? 0) + v.price;
      return acc;
    }, {}),
  ).map(([name, value]) => ({ name, value }));

  const bookingsByVehicle = Object.entries(
    bookings.reduce<Record<string, number>>((acc, b) => {
      acc[b.vehicleName] = (acc[b.vehicleName] ?? 0) + 1;
      return acc;
    }, {}),
  ).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value).slice(0, 6);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card><CardBody>
          <p className="text-xs text-navy-500 mb-1">Sold Value</p>
          <p className="text-2xl font-bold text-navy-900">{formatCurrency(salesValue)}</p>
        </CardBody></Card>
        <Card><CardBody>
          <p className="text-xs text-navy-500 mb-1">Reserved Value</p>
          <p className="text-2xl font-bold text-navy-900">{formatCurrency(reservedValue)}</p>
        </CardBody></Card>
        <Card><CardBody>
          <p className="text-xs text-navy-500 mb-1">Available Inventory Value</p>
          <p className="text-2xl font-bold text-navy-900">{formatCurrency(availableValue)}</p>
        </CardBody></Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><h3 className="text-sm font-semibold text-navy-900">Inventory Value by Brand</h3></CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={byBrand}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#94A3B8" />
                <YAxis tick={{ fontSize: 11 }} stroke="#94A3B8" tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} />
                <Tooltip formatter={(v) => formatCurrency(Number(v))} />
                <Bar dataKey="value" fill="#b4232f" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        <Card>
          <CardHeader><h3 className="text-sm font-semibold text-navy-900">Most Test-Drive-Requested Vehicles</h3></CardHeader>
          <CardBody>
            {bookingsByVehicle.length === 0 ? (
              <p className="text-sm text-navy-400 text-center py-10">No test drive data yet.</p>
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={bookingsByVehicle} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11 }} stroke="#94A3B8" />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} stroke="#94A3B8" width={120} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#1a1a2e" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardBody>
        </Card>
      </div>

      <p className="text-xs text-navy-400 text-center">All figures are derived from fictional demo data.</p>
    </div>
  );
}

import { useMemo } from 'react';
import { useManufacturingStore } from '../../hooks/useManufacturingStore';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, CartesianGrid } from 'recharts';

const IC = { blue: '#2563EB', carbon: '#0C0C0C', forge: '#E8540C' } as const;
const CHART_COLORS = [IC.blue, '#059669', '#D97706', '#7C3AED', '#DC2626', '#71717A'];

export function MfgReportsPage() {
  const { products, rfqs, customers } = useManufacturingStore();

  const productsByCategory = useMemo(() => {
    const map: Record<string, number> = {};
    products.forEach((p) => { map[p.category] = (map[p.category] || 0) + 1; });
    return Object.entries(map).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
  }, [products]);

  const rfqStatusDist = useMemo(() => {
    const map: Record<string, number> = {};
    rfqs.forEach((r) => { map[r.status] = (map[r.status] || 0) + 1; });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [rfqs]);

  const rfqByIndustry = useMemo(() => {
    const map: Record<string, number> = {};
    rfqs.forEach((r) => {
      const ind = r.industry || 'Unspecified';
      map[ind] = (map[ind] || 0) + 1;
    });
    return Object.entries(map).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
  }, [rfqs]);

  const customersByStatus = useMemo(() => {
    const map: Record<string, number> = {};
    customers.forEach((c) => { map[c.status] = (map[c.status] || 0) + 1; });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [customers]);

  const monthlyTrend = useMemo(() => {
    const map: Record<string, number> = {};
    rfqs.forEach((r) => {
      const d = new Date(r.createdAt);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      map[key] = (map[key] || 0) + 1;
    });
    return Object.entries(map).sort().map(([month, count]) => ({ month, count }));
  }, [rfqs]);

  const kpi = useMemo(() => ({
    totalProducts: products.length,
    activeProducts: products.filter((p) => p.status === 'available').length,
    totalRfqs: rfqs.length,
    acceptedRfqs: rfqs.filter((r) => r.status === 'accepted').length,
    totalCustomers: customers.length,
    activeCustomers: customers.filter((c) => c.status === 'active').length,
  }), [products, rfqs, customers]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', system-ui", color: IC.carbon }}>
          Reports
        </h1>
        <p className="font-mono text-xs tracking-[0.15em] uppercase text-zinc-500 mt-1">Overview of products, RFQs and customers</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { label: 'Active Products', value: kpi.activeProducts, sub: `of ${kpi.totalProducts} total` },
          { label: 'Total RFQs', value: kpi.totalRfqs, sub: `${kpi.acceptedRfqs} accepted` },
          { label: 'Active Customers', value: kpi.activeCustomers, sub: `of ${kpi.totalCustomers} total` },
        ].map((k) => (
          <div key={k.label} className="bg-white border-2 border-zinc-200 p-4">
            <p className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', system-ui", color: IC.carbon }}>{k.value}</p>
            <p className="text-sm text-zinc-600 mt-0.5">{k.label}</p>
            <p className="font-mono text-[10px] text-zinc-400 mt-0.5">{k.sub}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white border-2 border-zinc-200 p-5">
          <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400 mb-4">Products by Category</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={productsByCategory} layout="vertical" margin={{ left: 10, right: 10 }}>
              <XAxis type="number" allowDecimals={false} />
              <YAxis type="category" dataKey="name" width={130} tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v) => [Number(v), 'Products']} />
              <Bar dataKey="count" fill={IC.blue} barSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border-2 border-zinc-200 p-5">
          <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400 mb-4">RFQ Status Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={rfqStatusDist} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}
                label={({ name, percent }) => `${name} ${Math.round((percent as number) * 100)}%`} labelLine={false}
                strokeWidth={2} stroke="#fff">
                {rfqStatusDist.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border-2 border-zinc-200 p-5">
          <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400 mb-4">RFQs by Industry</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={rfqByIndustry}>
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis allowDecimals={false} />
              <Tooltip formatter={(v) => [Number(v), 'RFQs']} />
              <Bar dataKey="count" fill="#7C3AED" barSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border-2 border-zinc-200 p-5">
          <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400 mb-4">Customers by Status</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={customersByStatus} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}
                label={({ name, percent }) => `${name} ${Math.round((percent as number) * 100)}%`} labelLine={false}
                strokeWidth={2} stroke="#fff">
                {customersByStatus.map((_, i) => (
                  <Cell key={i} fill={['#059669', IC.blue, '#71717A'][i % 3]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly trend */}
      {monthlyTrend.length > 1 && (
        <div className="bg-white border-2 border-zinc-200 p-5">
          <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400 mb-4">RFQ Monthly Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke={IC.blue} strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <p className="text-[10px] font-mono text-zinc-400 text-center">All data is fictional demo data stored in your browser.</p>
    </div>
  );
}

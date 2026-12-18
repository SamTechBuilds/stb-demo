import { useMemo } from 'react';
import { useManufacturingStore } from '../../hooks/useManufacturingStore';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from 'recharts';
import { Package, FileText, Users, TrendingUp } from 'lucide-react';

const IC = { blue: '#2563EB', carbon: '#0C0C0C', forge: '#E8540C' } as const;

const STATUS_COLORS: Record<string, string> = {
  new: IC.blue,
  reviewing: '#D97706',
  quoted: '#7C3AED',
  accepted: '#059669',
  rejected: '#DC2626',
  closed: '#71717A',
};

export function MfgDashboardPage() {
  const { products, rfqs, customers } = useManufacturingStore();

  const rfqByStatus = useMemo(() => {
    const map: Record<string, number> = {};
    rfqs.forEach((r) => { map[r.status] = (map[r.status] || 0) + 1; });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [rfqs]);

  const topCategories = useMemo(() => {
    const map: Record<string, number> = {};
    products.forEach((p) => { map[p.category] = (map[p.category] || 0) + 1; });
    return Object.entries(map).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 6);
  }, [products]);

  const kpis = [
    { label: 'Products', value: products.length, sub: `${products.filter((p) => p.status === 'available').length} available`, icon: Package, accent: IC.blue },
    { label: 'RFQs', value: rfqs.length, sub: `${rfqs.filter((r) => r.status === 'new').length} new`, icon: FileText, accent: IC.forge },
    { label: 'Customers', value: customers.length, sub: `${customers.filter((c) => c.status === 'active').length} active`, icon: Users, accent: '#059669' },
    { label: 'Conversion', value: rfqs.length ? `${Math.round((rfqs.filter((r) => r.status === 'accepted').length / rfqs.length) * 100)}%` : '0%', sub: 'accepted RFQs', icon: TrendingUp, accent: '#7C3AED' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', system-ui", color: IC.carbon }}>
          Dashboard
        </h1>
        <p className="font-mono text-xs tracking-[0.15em] uppercase text-zinc-500 mt-1">Operations Overview</p>
      </div>

      {/* KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div key={k.label} className="bg-white border-2 border-zinc-200 p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400">{k.label}</span>
              <div className="w-8 h-8 flex items-center justify-center border-2 border-zinc-200">
                <k.icon className="w-4 h-4" style={{ color: k.accent }} />
              </div>
            </div>
            <p className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', system-ui", color: IC.carbon }}>
              {k.value}
            </p>
            <p className="text-xs text-zinc-500 mt-0.5">{k.sub}</p>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* RFQ Status */}
        <div className="bg-white border-2 border-zinc-200 p-5">
          <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400 mb-4">RFQ Status Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={rfqByStatus}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                strokeWidth={2}
                stroke="#fff"
                label={({ name, percent }) => `${name} ${Math.round((percent as number) * 100)}%`}
                labelLine={false}
              >
                {rfqByStatus.map((entry) => (
                  <Cell key={entry.name} fill={STATUS_COLORS[entry.name] || '#71717A'} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Products by Category */}
        <div className="bg-white border-2 border-zinc-200 p-5">
          <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400 mb-4">Products by Category</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={topCategories} layout="vertical" margin={{ left: 10, right: 10 }}>
              <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="name" width={130} tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v) => [Number(v), 'Products']} />
              <Bar dataKey="count" fill={IC.blue} barSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent RFQs table */}
      <div className="bg-white border-2 border-zinc-200">
        <div className="px-5 py-4 border-b-2 border-zinc-200">
          <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400">Recent RFQs</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-zinc-200">
                <th className="text-left px-5 py-3 font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400">RFQ #</th>
                <th className="text-left px-5 py-3 font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400">Company</th>
                <th className="text-left px-5 py-3 font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400">Product</th>
                <th className="text-left px-5 py-3 font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400">Status</th>
                <th className="text-left px-5 py-3 font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400">Priority</th>
              </tr>
            </thead>
            <tbody>
              {rfqs.slice(0, 5).map((r) => (
                <tr key={r.id} className="border-b border-zinc-100 hover:bg-zinc-50">
                  <td className="px-5 py-3 font-mono text-xs text-zinc-500">{r.rfqNumber}</td>
                  <td className="px-5 py-3 font-medium" style={{ color: IC.carbon }}>{r.companyName}</td>
                  <td className="px-5 py-3 text-zinc-600">{r.productName}</td>
                  <td className="px-5 py-3">
                    <span
                      className="font-mono text-[10px] tracking-[0.1em] uppercase px-2 py-0.5 border"
                      style={{ color: STATUS_COLORS[r.status] || '#71717A', borderColor: STATUS_COLORS[r.status] || '#71717A' }}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-zinc-500">{r.priority}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-[10px] font-mono text-zinc-400 text-center">All data is fictional demo data stored in your browser.</p>
    </div>
  );
}

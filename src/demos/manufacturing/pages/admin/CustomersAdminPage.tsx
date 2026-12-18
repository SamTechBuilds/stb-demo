import { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { useManufacturingStore } from '../../hooks/useManufacturingStore';
import type { MfgCustomer } from '../../types';

const IC = { blue: '#2563EB', carbon: '#0C0C0C' } as const;

const STATUS_COLORS: Record<string, string> = {
  active: '#059669', prospect: IC.blue, inactive: '#71717A',
};

export function CustomersAdminPage() {
  const { customers, rfqs } = useManufacturingStore();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<MfgCustomer | null>(null);

  const filtered = useMemo(() => {
    if (!search.trim()) return customers;
    const q = search.toLowerCase();
    return customers.filter(
      (c) =>
        c.companyName.toLowerCase().includes(q) ||
        c.contactPerson.toLowerCase().includes(q) ||
        c.industry.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q)
    );
  }, [customers, search]);

  const customerRfqs = useMemo(() => {
    if (!selected) return [];
    return rfqs.filter((r) => r.companyName === selected.companyName);
  }, [selected, rfqs]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', system-ui", color: IC.carbon }}>
          Customers
        </h1>
        <p className="font-mono text-xs tracking-[0.15em] uppercase text-zinc-500 mt-1">{customers.length} B2B customers</p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by company, contact, industry or city..."
          className="w-full pl-10 pr-4 py-2 border-2 border-zinc-200 bg-white text-sm focus:outline-none focus:border-zinc-900" />
      </div>

      {/* Customer cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((c) => {
          const rfqCount = rfqs.filter((r) => r.companyName === c.companyName).length;
          return (
            <div key={c.id}
              className="bg-white border-2 border-zinc-200 p-4 hover:border-zinc-400 transition-colors cursor-pointer"
              onClick={() => setSelected(c)}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 flex items-center justify-center text-white font-bold text-sm shrink-0"
                  style={{ backgroundColor: IC.carbon }}>
                  {c.companyName.split(' ').slice(0, 2).map((w) => w[0]).join('')}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-sm truncate" style={{ color: IC.carbon }}>{c.companyName}</p>
                  <p className="text-xs text-zinc-500">{c.contactPerson}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <span className="font-mono text-[10px] tracking-[0.1em] uppercase px-2 py-0.5 border"
                  style={{ color: STATUS_COLORS[c.status] || '#71717A', borderColor: STATUS_COLORS[c.status] || '#71717A' }}>
                  {c.status}
                </span>
                <span className="text-[10px] text-zinc-400">{c.industry}</span>
                <span className="text-[10px] text-zinc-400">· {c.city}</span>
              </div>
              {rfqCount > 0 && (
                <p className="font-mono text-[10px] text-zinc-400 mt-2">{rfqCount} RFQ{rfqCount > 1 ? 's' : ''}</p>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p className="text-center text-zinc-400 py-8 text-sm col-span-full">No customers found</p>
        )}
      </div>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setSelected(null)}>
          <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto border-2 border-zinc-900" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-4 border-b-2 border-zinc-200">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: IC.carbon }}>
                  {selected.companyName.split(' ').slice(0, 2).map((w) => w[0]).join('')}
                </div>
                <div>
                  <h2 className="text-lg font-bold" style={{ fontFamily: "'Space Grotesk', system-ui", color: IC.carbon }}>{selected.companyName}</h2>
                  <span className="font-mono text-[10px] tracking-[0.1em] uppercase px-2 py-0.5 border"
                    style={{ color: STATUS_COLORS[selected.status] || '#71717A', borderColor: STATUS_COLORS[selected.status] || '#71717A' }}>
                    {selected.status}
                  </span>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="text-zinc-400 hover:text-zinc-700"><X className="w-5 h-5" /></button>
            </div>

            <div className="p-5">
              <div className="space-y-2 text-sm mb-6">
                {[
                  ['Contact', selected.contactPerson],
                  ['Email', selected.email],
                  ['Phone', selected.phone],
                  ['Industry', selected.industry],
                  ['City', selected.city],
                  ['Since', new Date(selected.createdAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between border-b border-zinc-100 pb-1">
                    <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-zinc-400">{label}</span>
                    <span className="text-zinc-800">{val}</span>
                  </div>
                ))}
              </div>

              {/* Customer RFQs */}
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400 mb-2">RFQ History ({customerRfqs.length})</p>
                {customerRfqs.length > 0 ? (
                  <div className="space-y-2">
                    {customerRfqs.map((r) => (
                      <div key={r.id} className="bg-zinc-50 border-2 border-zinc-200 p-3 text-sm">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-medium truncate" style={{ color: IC.carbon }}>{r.productName}</span>
                          <span className="font-mono text-[10px] tracking-[0.1em] uppercase px-2 py-0.5 border"
                            style={{
                              color: r.status === 'accepted' ? '#059669' : r.status === 'quoted' ? '#7C3AED' : r.status === 'new' ? IC.blue : '#71717A',
                              borderColor: r.status === 'accepted' ? '#059669' : r.status === 'quoted' ? '#7C3AED' : r.status === 'new' ? IC.blue : '#71717A',
                            }}>
                            {r.status}
                          </span>
                        </div>
                        <p className="font-mono text-xs text-zinc-400 mt-0.5">Qty {r.quantity} · {new Date(r.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-zinc-400">No RFQs from this customer</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <p className="text-[10px] font-mono text-zinc-400 text-center">All customer data is fictional and stored locally in your browser.</p>
    </div>
  );
}

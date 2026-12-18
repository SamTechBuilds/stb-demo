import { useState, useMemo } from 'react';
import { Search, X, ChevronDown } from 'lucide-react';
import { useManufacturingStore } from '../../hooks/useManufacturingStore';
import { SALES_REPS } from '../../types';
import type { Rfq, RfqStatus, RfqPriority } from '../../types';

const IC = { blue: '#2563EB', carbon: '#0C0C0C', forge: '#E8540C' } as const;

const STATUS_OPTIONS: RfqStatus[] = ['new', 'reviewing', 'quoted', 'accepted', 'rejected', 'closed'];
const PRIORITY_OPTIONS: RfqPriority[] = ['low', 'medium', 'high', 'urgent'];

const STATUS_COLORS: Record<string, string> = {
  new: IC.blue, reviewing: '#D97706', quoted: '#7C3AED',
  accepted: '#059669', rejected: '#DC2626', closed: '#71717A',
};

const PRIORITY_COLORS: Record<string, string> = {
  low: '#71717A', medium: IC.blue, high: '#D97706', urgent: '#DC2626',
};

export function RfqAdminPage() {
  const { rfqs, updateRfqStatus, updateRfqPriority, updateRfqNotes, updateRfqAssignedRep } = useManufacturingStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selected, setSelected] = useState<Rfq | null>(null);

  const filtered = useMemo(() => {
    let list = [...rfqs];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((r) =>
        r.companyName.toLowerCase().includes(q) ||
        r.rfqNumber.toLowerCase().includes(q) ||
        r.productName.toLowerCase().includes(q) ||
        r.contactPerson.toLowerCase().includes(q)
      );
    }
    if (statusFilter) list = list.filter((r) => r.status === statusFilter);
    return list;
  }, [rfqs, search, statusFilter]);

  const formatDate = (iso: string) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', system-ui", color: IC.carbon }}>
          RFQ Management
        </h1>
        <p className="font-mono text-xs tracking-[0.15em] uppercase text-zinc-500 mt-1">{rfqs.length} requests for quotation</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by company, RFQ#, product or contact..."
            className="w-full pl-10 pr-4 py-2 border-2 border-zinc-200 bg-white text-sm focus:outline-none focus:border-zinc-900" />
        </div>
        <div className="relative">
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
            className="appearance-none pl-3 pr-8 py-2 border-2 border-zinc-200 bg-white text-sm focus:outline-none focus:border-zinc-900">
            <option value="">All Statuses</option>
            {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
        </div>
      </div>

      {/* RFQ list */}
      <div className="space-y-3">
        {filtered.map((r) => (
          <div key={r.id}
            className="bg-white border-2 border-zinc-200 p-4 hover:border-zinc-400 transition-colors cursor-pointer"
            onClick={() => setSelected(r)}
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs text-zinc-400">{r.rfqNumber}</span>
                  <span className="font-mono text-[10px] tracking-[0.1em] uppercase px-2 py-0.5 border"
                    style={{ color: STATUS_COLORS[r.status] || '#71717A', borderColor: STATUS_COLORS[r.status] || '#71717A' }}>
                    {r.status}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.1em] uppercase px-2 py-0.5 border"
                    style={{ color: PRIORITY_COLORS[r.priority] || '#71717A', borderColor: PRIORITY_COLORS[r.priority] || '#71717A' }}>
                    {r.priority}
                  </span>
                </div>
                <p className="font-semibold text-sm" style={{ color: IC.carbon }}>{r.companyName}</p>
                <p className="text-xs text-zinc-500 mt-0.5">{r.productName} · Qty {r.quantity} {r.unit}</p>
                <p className="font-mono text-[10px] text-zinc-400 mt-1">Rep: {r.assignedRep}</p>
              </div>
              <div className="font-mono text-xs text-zinc-400 shrink-0">{formatDate(r.createdAt)}</div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-center text-zinc-400 py-8 text-sm">No RFQs found</p>
        )}
      </div>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setSelected(null)}>
          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto border-2 border-zinc-900" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-4 border-b-2 border-zinc-200">
              <div>
                <h2 className="text-lg font-bold" style={{ fontFamily: "'Space Grotesk', system-ui", color: IC.carbon }}>{selected.rfqNumber}</h2>
                <p className="text-sm text-zinc-500">{selected.companyName}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-zinc-400 hover:text-zinc-700"><X className="w-5 h-5" /></button>
            </div>

            <div className="p-5">
              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3 text-sm mb-6">
                {[
                  ['Contact', selected.contactPerson],
                  ['Email', selected.email],
                  ['Phone', selected.phone],
                  ['Industry', selected.industry || '—'],
                  ['Product', selected.productName],
                  ['Category', selected.productCategory || '—'],
                  ['Quantity', `${selected.quantity} ${selected.unit}`],
                  ['Location', selected.deliveryLocation],
                  ['Timeline', selected.deliveryTimeline || '—'],
                  ['Created', formatDate(selected.createdAt)],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between border-b border-zinc-100 pb-1">
                    <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-zinc-400">{label}</span>
                    <span className="text-zinc-800 font-medium">{val}</span>
                  </div>
                ))}
              </div>

              {selected.technicalRequirements && (
                <div className="mb-4">
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400 mb-1">Technical Requirements</p>
                  <p className="text-sm text-zinc-700 bg-zinc-50 border-2 border-zinc-200 p-3">{selected.technicalRequirements}</p>
                </div>
              )}

              {selected.additionalNotes && (
                <div className="mb-4">
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400 mb-1">Additional Notes</p>
                  <p className="text-sm text-zinc-700 bg-zinc-50 border-2 border-zinc-200 p-3">{selected.additionalNotes}</p>
                </div>
              )}

              {/* Admin controls */}
              <div className="border-t-2 border-zinc-200 pt-4 mt-4">
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400 mb-3">Admin Controls</p>
                <div className="grid sm:grid-cols-2 gap-3 mb-4">
                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.15em] uppercase text-zinc-400 mb-1">Status</label>
                    <select
                      value={selected.status}
                      onChange={(e) => { const s = e.target.value as RfqStatus; updateRfqStatus(selected.id, s); setSelected({ ...selected, status: s }); }}
                      className="w-full px-3 py-2 border-2 border-zinc-200 text-sm bg-white focus:outline-none focus:border-zinc-900"
                    >
                      {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.15em] uppercase text-zinc-400 mb-1">Priority</label>
                    <select
                      value={selected.priority}
                      onChange={(e) => { const p = e.target.value as RfqPriority; updateRfqPriority(selected.id, p); setSelected({ ...selected, priority: p }); }}
                      className="w-full px-3 py-2 border-2 border-zinc-200 text-sm bg-white focus:outline-none focus:border-zinc-900"
                    >
                      {PRIORITY_OPTIONS.map((p) => <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.15em] uppercase text-zinc-400 mb-1">Assigned Sales Rep</label>
                    <select
                      value={selected.assignedRep}
                      onChange={(e) => { const rep = e.target.value; updateRfqAssignedRep(selected.id, rep); setSelected({ ...selected, assignedRep: rep }); }}
                      className="w-full px-3 py-2 border-2 border-zinc-200 text-sm bg-white focus:outline-none focus:border-zinc-900"
                    >
                      {SALES_REPS.map((rep) => <option key={rep} value={rep}>{rep}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.15em] uppercase text-zinc-400 mb-1">Internal Notes</label>
                  <textarea
                    value={selected.internalNotes}
                    onChange={(e) => setSelected({ ...selected, internalNotes: e.target.value })}
                    onBlur={() => updateRfqNotes(selected.id, selected.internalNotes)}
                    rows={3}
                    className="w-full px-3 py-2 border-2 border-zinc-200 text-sm focus:outline-none focus:border-zinc-900"
                    placeholder="Internal notes — not visible to the customer"
                  />
                </div>
              </div>

              {/* Customer enquiry history */}
              {(() => {
                const history = rfqs.filter((r) => r.email === selected.email && r.id !== selected.id);
                if (history.length === 0) return null;
                return (
                  <div className="border-t-2 border-zinc-200 pt-4 mt-4">
                    <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400 mb-3">
                      Customer Enquiry History ({history.length})
                    </p>
                    <div className="space-y-2">
                      {history.map((h) => (
                        <button
                          key={h.id}
                          onClick={() => setSelected(h)}
                          className="w-full text-left flex items-center justify-between gap-3 bg-zinc-50 border-2 border-zinc-200 hover:border-zinc-400 transition-colors p-3"
                        >
                          <div className="min-w-0">
                            <p className="font-mono text-xs text-zinc-400">{h.rfqNumber}</p>
                            <p className="text-sm text-zinc-800 truncate">{h.productName} · Qty {h.quantity} {h.unit}</p>
                          </div>
                          <span className="font-mono text-[10px] tracking-[0.1em] uppercase px-2 py-0.5 border shrink-0"
                            style={{ color: STATUS_COLORS[h.status] || '#71717A', borderColor: STATUS_COLORS[h.status] || '#71717A' }}>
                            {h.status}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

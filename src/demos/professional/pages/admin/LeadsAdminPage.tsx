import { useStore } from '@/demos/professional/hooks/useStore';
import { formatDateTime } from '@/shared/utils/format';
import type { LeadStatus } from '@/demos/professional/types';

const STATUSES: LeadStatus[] = ['new', 'contacted', 'qualified', 'closed'];

export function LeadsAdminPage() {
  const { leads, updateLeadStatus } = useStore();

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Leads ({leads.length})</h1>
      <div className="bg-white rounded-2xl border border-stone-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b border-stone-200">
              <th className="p-3">Reference</th>
              <th className="p-3">Contact</th>
              <th className="p-3">Service Interest</th>
              <th className="p-3">Received</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((l) => (
              <tr key={l.id} className="border-b border-stone-100 last:border-0">
                <td className="p-3 font-semibold">{l.reference}</td>
                <td className="p-3">{l.name}<br /><span className="opacity-50 text-xs">{l.company} · {l.email}</span></td>
                <td className="p-3">{l.serviceInterest}</td>
                <td className="p-3 opacity-60">{formatDateTime(l.createdAt)}</td>
                <td className="p-3">
                  <select value={l.status} onChange={(e) => updateLeadStatus(l.id, e.target.value as LeadStatus)} className="border border-stone-200 rounded-lg px-2 py-1 text-xs">
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

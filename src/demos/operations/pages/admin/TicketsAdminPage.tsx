import { useStore } from '@/demos/operations/hooks/useStore';
import { formatDateTime } from '@/shared/utils/format';
import type { TicketStatus } from '@/demos/operations/types';

const STATUSES: TicketStatus[] = ['open', 'in-progress', 'resolved', 'closed'];

export function TicketsAdminPage() {
  const { tickets, agents, updateTicket } = useStore();

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Tickets ({tickets.length})</h1>
      <div className="bg-white rounded-2xl border border-stone-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b border-stone-200">
              <th className="p-3">Reference</th>
              <th className="p-3">Subject</th>
              <th className="p-3">Requester</th>
              <th className="p-3">Priority</th>
              <th className="p-3">Assigned</th>
              <th className="p-3">Status</th>
              <th className="p-3">Received</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => (
              <tr key={t.id} className="border-b border-stone-100 last:border-0">
                <td className="p-3 font-semibold">{t.reference}</td>
                <td className="p-3">{t.subject}<br /><span className="opacity-50 text-xs">{t.category}</span></td>
                <td className="p-3">{t.requesterName}</td>
                <td className="p-3 capitalize">{t.priority}</td>
                <td className="p-3">
                  <select value={t.assignedAgentId ?? ''} onChange={(e) => updateTicket(t.id, { assignedAgentId: e.target.value || null })} className="border border-stone-200 rounded-lg px-2 py-1 text-xs">
                    <option value="">Unassigned</option>
                    {agents.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
                  </select>
                </td>
                <td className="p-3">
                  <select value={t.status} onChange={(e) => updateTicket(t.id, { status: e.target.value as TicketStatus })} className="border border-stone-200 rounded-lg px-2 py-1 text-xs">
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td className="p-3 opacity-60 text-xs">{formatDateTime(t.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

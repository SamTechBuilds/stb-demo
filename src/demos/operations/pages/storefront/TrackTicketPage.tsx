import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useStore } from '@/demos/operations/hooks/useStore';
import { ST, functional } from '@/demos/operations/layouts/StorefrontLayout';
import { Input } from '@/shared/ui/Input';
import { Badge } from '@/shared/ui/Badge';
import { formatDateTime } from '@/shared/utils/format';
import type { TicketStatus } from '@/demos/operations/types';

const STATUS_VARIANT: Record<TicketStatus, 'default' | 'success' | 'warning' | 'danger' | 'info'> = {
  open: 'warning', 'in-progress': 'info', resolved: 'success', closed: 'default',
};

export function TrackTicketPage() {
  const { tickets, agents } = useStore();
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get('ref') ?? '');
  const [searched, setSearched] = useState(!!params.get('ref'));

  const ticket = tickets.find((t) => t.reference.toLowerCase() === query.trim().toLowerCase());
  const agent = ticket?.assignedAgentId ? agents.find((a) => a.id === ticket.assignedAgentId) : null;

  return (
    <div className="max-w-2xl mx-auto px-5 sm:px-8 py-14">
      <h1 className="text-3xl font-bold mb-6" style={functional}>Track Your Ticket</h1>
      <form onSubmit={(e) => { e.preventDefault(); setSearched(true); }} className="flex gap-3 mb-8">
        <div className="flex-1">
          <Input label="" placeholder="Enter ticket reference, e.g. ST-10234" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <button type="submit" className="px-5 rounded-xl text-white font-bold flex items-center gap-2" style={{ backgroundColor: ST.ink }}><Search className="w-4 h-4" /> Track</button>
      </form>

      {searched && !ticket && <p className="text-sm" style={{ color: ST.muted }}>No ticket found with that reference. Try ST-10234 (seeded demo ticket).</p>}

      {ticket && (
        <div className="p-6 rounded-2xl border bg-white" style={{ borderColor: ST.line }}>
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-xs opacity-60 mb-1">{ticket.reference}</p>
              <p className="font-bold text-lg">{ticket.subject}</p>
            </div>
            <Badge variant={STATUS_VARIANT[ticket.status]}>{ticket.status}</Badge>
          </div>
          <p className="text-sm mb-5" style={{ color: ST.muted }}>{ticket.description}</p>
          <div className="grid grid-cols-2 gap-4 text-sm mb-4">
            <div><p style={{ color: ST.muted }}>Category</p><p className="font-semibold">{ticket.category}</p></div>
            <div><p style={{ color: ST.muted }}>Priority</p><p className="font-semibold capitalize">{ticket.priority}</p></div>
            <div><p style={{ color: ST.muted }}>SLA Target</p><p className="font-semibold">{ticket.slaHours}h</p></div>
            <div><p style={{ color: ST.muted }}>Assigned To</p><p className="font-semibold">{agent?.name ?? 'Unassigned'}</p></div>
          </div>
          <p className="text-xs opacity-50 pt-4 border-t" style={{ borderColor: ST.line }}>Submitted {formatDateTime(ticket.createdAt)} · Last updated {formatDateTime(ticket.updatedAt)}</p>
        </div>
      )}
    </div>
  );
}

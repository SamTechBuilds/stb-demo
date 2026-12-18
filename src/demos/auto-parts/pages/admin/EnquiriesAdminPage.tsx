import { useState } from 'react';
import { Search, Mail, MessageSquare } from 'lucide-react';
import { useStore } from '@/demos/auto-parts/hooks/useStore';
import { Badge, Modal } from '@/shared/ui';
import { formatDateTime } from '@/shared/utils/format';
import type { EnquiryStatus } from '@/demos/auto-parts/types';

const STATUS_BADGE: Record<EnquiryStatus, 'info' | 'warning' | 'success'> = {
  new: 'info',
  'in-progress': 'warning',
  resolved: 'success',
};

export function EnquiriesAdminPage() {
  const { enquiries, updateEnquiryStatus } = useStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<EnquiryStatus | 'all'>('all');
  const [detailId, setDetailId] = useState<string | null>(null);

  const filtered = enquiries.filter((e) => {
    const matchesSearch =
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.email.toLowerCase().includes(search.toLowerCase()) ||
      e.reference.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || e.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const detail = detailId ? enquiries.find((e) => e.id === detailId) : null;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="text-lg font-bold text-navy-900">Enquiries ({enquiries.length})</h2>
        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as EnquiryStatus | 'all')}
            className="px-3 py-2 rounded-lg border border-navy-300 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500/40"
          >
            <option value="all">All statuses</option>
            <option value="new">New</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
            <input
              type="text"
              placeholder="Search enquiries..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-2 rounded-lg border border-navy-300 text-sm w-56 focus:outline-none focus:ring-2 focus:ring-accent-500/40"
            />
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-navy-200 p-10 text-center text-sm text-navy-500">
          <MessageSquare className="w-8 h-8 text-navy-300 mx-auto mb-3" />
          No enquiries {enquiries.length > 0 ? 'match your filters' : 'yet — submissions from the storefront Contact page will appear here'}.
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-navy-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-navy-50 text-navy-500 text-xs uppercase tracking-wide">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Reference</th>
                <th className="text-left px-4 py-3 font-medium">From</th>
                <th className="text-left px-4 py-3 font-medium hidden sm:table-cell">Subject</th>
                <th className="text-left px-4 py-3 font-medium hidden md:table-cell">Received</th>
                <th className="text-left px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100">
              {filtered.map((e) => (
                <tr
                  key={e.id}
                  onClick={() => setDetailId(e.id)}
                  className="hover:bg-navy-50 cursor-pointer transition-colors"
                >
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-navy-900">{e.reference}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-navy-900">{e.name}</p>
                    <p className="text-xs text-navy-400 flex items-center gap-1">
                      <Mail className="w-3 h-3" /> {e.email}
                    </p>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell text-navy-600">{e.subject || '—'}</td>
                  <td className="px-4 py-3 hidden md:table-cell text-navy-400 text-xs">{formatDateTime(e.createdAt)}</td>
                  <td className="px-4 py-3">
                    <Badge variant={STATUS_BADGE[e.status]}>{e.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={Boolean(detail)} onClose={() => setDetailId(null)} title={detail?.reference ?? ''}>
        {detail && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-xs text-navy-400 mb-0.5">From</p>
                <p className="font-medium text-navy-900">{detail.name}</p>
              </div>
              <div>
                <p className="text-xs text-navy-400 mb-0.5">Email</p>
                <p className="font-medium text-navy-900">{detail.email}</p>
              </div>
              <div>
                <p className="text-xs text-navy-400 mb-0.5">Subject</p>
                <p className="font-medium text-navy-900">{detail.subject || '—'}</p>
              </div>
              <div>
                <p className="text-xs text-navy-400 mb-0.5">Received</p>
                <p className="font-medium text-navy-900">{formatDateTime(detail.createdAt)}</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-navy-400 mb-1">Message</p>
              <p className="text-sm text-navy-700 bg-navy-50 rounded-lg p-3 leading-relaxed">{detail.message}</p>
            </div>
            <div>
              <p className="text-xs text-navy-400 mb-1.5">Status</p>
              <div className="flex gap-2">
                {(['new', 'in-progress', 'resolved'] as EnquiryStatus[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => updateEnquiryStatus(detail.id, s)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                      detail.status === s
                        ? 'bg-accent-500 text-white'
                        : 'bg-navy-100 text-navy-600 hover:bg-navy-200'
                    }`}
                  >
                    {s.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

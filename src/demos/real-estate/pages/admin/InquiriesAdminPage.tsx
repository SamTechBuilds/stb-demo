import { useStore } from '@/demos/real-estate/hooks/useStore';
import { Badge } from '@/shared/ui';
import { formatDate } from '@/shared/utils/format';
import type { InquiryStatus } from '@/demos/real-estate/types';

const STATUS_OPTIONS: InquiryStatus[] = ['new', 'contacted', 'scheduled', 'closed'];

export function InquiriesAdminPage() {
  const { inquiries, updateInquiryStatus } = useStore();
  return (
    <div>
      <h2 className="text-lg font-bold text-stone-900 mb-6">Inquiries ({inquiries.length})</h2>
      <div className="space-y-3">
        {inquiries.map((i) => (
          <div key={i.id} className="bg-white rounded-xl border border-stone-200 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
              <div><p className="font-semibold">{i.name}</p><p className="text-xs text-stone-400">{i.email} · {i.phone}</p></div>
              <div className="flex items-center gap-2">
                <select value={i.status} onChange={(e) => updateInquiryStatus(i.id, e.target.value as InquiryStatus)} className="text-xs rounded border border-stone-200 px-2 py-1">
                  {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <Badge variant={i.status === 'closed' ? 'success' : i.status === 'scheduled' ? 'info' : 'warning'}>{i.status}</Badge>
              </div>
            </div>
            <p className="text-sm text-stone-600">{i.propertyTitle}{i.preferredDate ? ` — Preferred: ${formatDate(i.preferredDate)}` : ''}</p>
            {i.message && <p className="text-sm text-stone-500 italic mt-1">"{i.message}"</p>}
            <p className="text-xs font-mono text-stone-400 mt-2">{i.reference}</p>
          </div>
        ))}
        {inquiries.length === 0 && <p className="text-center py-10 text-stone-400 text-sm">No inquiries yet.</p>}
      </div>
    </div>
  );
}

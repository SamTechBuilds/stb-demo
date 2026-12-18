import { useStore } from '@/demos/wholesale/hooks/useStore';
import { Badge } from '@/shared/ui';
import { formatDate } from '@/shared/utils/format';
import type { EnquiryStatus } from '@/demos/wholesale/types';

const STATUS_OPTIONS: EnquiryStatus[] = ['new', 'in-progress', 'resolved'];
const STATUS_BADGE: Record<EnquiryStatus, 'info' | 'warning' | 'success'> = { new: 'info', 'in-progress': 'warning', resolved: 'success' };

export function EnquiriesAdminPage() {
  const { enquiries, updateEnquiryStatus } = useStore();

  return (
    <div>
      <h2 className="text-lg font-bold text-slate-900 mb-6">Bulk Enquiries ({enquiries.length})</h2>
      <div className="space-y-3">
        {enquiries.map((e) => (
          <div key={e.id} className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
              <div><p className="font-semibold text-slate-900">{e.companyName}</p><p className="text-xs text-slate-400">{e.reference} · {e.contactPerson} · {e.email}</p></div>
              <div className="flex items-center gap-2">
                <select value={e.status} onChange={(ev) => updateEnquiryStatus(e.id, ev.target.value as EnquiryStatus)} className="text-xs rounded border border-slate-200 px-2 py-1">
                  {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <Badge variant={STATUS_BADGE[e.status]}>{e.status}</Badge>
              </div>
            </div>
            <p className="text-sm text-slate-600">{e.productName} · Qty {e.quantity}</p>
            <p className="text-sm text-slate-500 mt-1 bg-slate-50 rounded p-2">{e.message}</p>
            <p className="text-xs text-slate-400 mt-2">{formatDate(e.createdAt)}</p>
          </div>
        ))}
        {enquiries.length === 0 && <p className="text-center py-10 text-slate-400 text-sm">No enquiries yet.</p>}
      </div>
    </div>
  );
}

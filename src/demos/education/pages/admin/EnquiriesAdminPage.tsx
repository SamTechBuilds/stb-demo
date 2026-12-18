import { useStore } from '@/demos/education/hooks/useStore';
import { Badge } from '@/shared/ui';
import { formatDate } from '@/shared/utils/format';
import type { EnquiryStatus } from '@/demos/education/types';

const STATUS_OPTIONS: EnquiryStatus[] = ['new', 'in-progress', 'resolved'];

export function EnquiriesAdminPage() {
  const { enquiries, updateEnquiryStatus } = useStore();
  return (
    <div>
      <h2 className="text-lg font-bold text-stone-900 mb-6">Enquiries ({enquiries.length})</h2>
      <div className="space-y-3">
        {enquiries.map((e) => (
          <div key={e.id} className="bg-white rounded-xl border border-stone-200 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
              <div><p className="font-semibold">{e.name}</p><p className="text-xs text-stone-400">{e.email} · {formatDate(e.createdAt)}</p></div>
              <div className="flex items-center gap-2">
                <select value={e.status} onChange={(ev) => updateEnquiryStatus(e.id, ev.target.value as EnquiryStatus)} className="text-xs rounded border border-stone-200 px-2 py-1">
                  {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <Badge variant={e.status === 'resolved' ? 'success' : e.status === 'new' ? 'warning' : 'info'}>{e.status}</Badge>
              </div>
            </div>
            <p className="text-sm text-stone-600">{e.message}</p>
          </div>
        ))}
        {enquiries.length === 0 && <p className="text-center py-10 text-stone-400 text-sm">No enquiries yet.</p>}
      </div>
    </div>
  );
}

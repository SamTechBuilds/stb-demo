import { useStore } from '@/demos/hospitality/hooks/useStore';
import { formatDateTime } from '@/shared/utils/format';

export function EnquiriesAdminPage() {
  const { enquiries, updateEnquiryStatus } = useStore();
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Enquiries ({enquiries.length})</h1>
      <div className="space-y-3">
        {enquiries.map((e) => (
          <div key={e.id} className="bg-white rounded-2xl border border-stone-200 p-5">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="font-semibold">{e.name}</p>
                <p className="text-xs opacity-50">{e.email} · {formatDateTime(e.createdAt)}</p>
              </div>
              <select value={e.status} onChange={(ev) => updateEnquiryStatus(e.id, ev.target.value as 'new' | 'responded')} className="border border-stone-200 rounded-lg px-2 py-1 text-xs">
                <option value="new">new</option>
                <option value="responded">responded</option>
              </select>
            </div>
            <p className="text-sm opacity-80">{e.message}</p>
          </div>
        ))}
        {enquiries.length === 0 && <p className="text-sm opacity-60">No enquiries yet.</p>}
      </div>
    </div>
  );
}

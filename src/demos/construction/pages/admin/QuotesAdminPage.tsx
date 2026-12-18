import { useStore } from '@/demos/construction/hooks/useStore';
import { Badge } from '@/shared/ui';
import { formatDate } from '@/shared/utils/format';
import type { QuoteStatus } from '@/demos/construction/types';

const STATUS_OPTIONS: QuoteStatus[] = ['new', 'reviewing', 'quoted', 'closed'];

export function QuotesAdminPage() {
  const { quotes, updateQuoteStatus } = useStore();
  return (
    <div>
      <h2 className="text-lg font-bold text-stone-900 mb-6">Quote Requests ({quotes.length})</h2>
      <div className="space-y-3">
        {quotes.map((q) => (
          <div key={q.id} className="bg-white rounded-xl border border-stone-200 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
              <div><p className="font-semibold">{q.contactName} — {q.companyName}</p><p className="text-xs text-stone-400">{q.email} · {q.phone}</p></div>
              <div className="flex items-center gap-2">
                <select value={q.status} onChange={(e) => updateQuoteStatus(q.id, e.target.value as QuoteStatus)} className="text-xs rounded border border-stone-200 px-2 py-1">
                  {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <Badge variant={q.status === 'closed' ? 'success' : q.status === 'quoted' ? 'info' : 'warning'}>{q.status}</Badge>
              </div>
            </div>
            <p className="text-sm text-stone-600">{q.projectType} · {q.budget} · {formatDate(q.createdAt)}</p>
            <p className="text-sm text-stone-500 italic mt-1">"{q.details}"</p>
            <p className="text-xs font-mono text-stone-400 mt-2">{q.reference}</p>
          </div>
        ))}
        {quotes.length === 0 && <p className="text-center py-10 text-stone-400 text-sm">No quote requests yet.</p>}
      </div>
    </div>
  );
}

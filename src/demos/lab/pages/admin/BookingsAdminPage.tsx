import { useStore } from '@/demos/lab/hooks/useStore';
import { Badge } from '@/shared/ui';
import { formatDate } from '@/shared/utils/format';
import type { BookingStatus } from '@/demos/lab/types';

const STATUS_OPTIONS: BookingStatus[] = ['scheduled', 'sample-collected', 'in-progress', 'completed', 'cancelled'];

export function BookingsAdminPage() {
  const { bookings, updateBookingStatus } = useStore();
  return (
    <div>
      <h2 className="text-lg font-bold text-stone-900 mb-6">Bookings ({bookings.length})</h2>
      <div className="space-y-3">
        {bookings.map((b) => (
          <div key={b.id} className="bg-white rounded-xl border border-stone-200 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
              <div><p className="font-semibold">{b.patientName}</p><p className="text-xs text-stone-400">{b.patientEmail} · {b.patientPhone}</p></div>
              <div className="flex items-center gap-2">
                <select value={b.status} onChange={(e) => updateBookingStatus(b.id, e.target.value as BookingStatus)} className="text-xs rounded border border-stone-200 px-2 py-1">
                  {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <Badge variant={b.status === 'completed' ? 'success' : b.status === 'cancelled' ? 'danger' : 'info'}>{b.status}</Badge>
              </div>
            </div>
            <p className="text-sm text-stone-600">{b.testName} — {b.locationName}</p>
            <p className="text-sm text-stone-500">{formatDate(b.preferredDate)} at {b.preferredTime}</p>
            <p className="text-xs font-mono text-stone-400 mt-2">{b.reference}</p>
          </div>
        ))}
        {bookings.length === 0 && <p className="text-center py-10 text-stone-400 text-sm">No bookings yet.</p>}
      </div>
    </div>
  );
}

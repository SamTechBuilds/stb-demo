import { useStore } from '@/demos/hospitality/hooks/useStore';
import { formatDate, formatDateTime } from '@/shared/utils/format';
import type { BookingStatus } from '@/demos/hospitality/types';

const STATUSES: BookingStatus[] = ['pending', 'confirmed', 'completed', 'cancelled'];

export function BookingsAdminPage() {
  const { bookings, updateBookingStatus } = useStore();

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Bookings ({bookings.length})</h1>
      <div className="bg-white rounded-2xl border border-stone-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b border-stone-200">
              <th className="p-3">Reference</th>
              <th className="p-3">Guest</th>
              <th className="p-3">Hotel / Room</th>
              <th className="p-3">Dates</th>
              <th className="p-3">Total</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id} className="border-b border-stone-100 last:border-0">
                <td className="p-3 font-semibold">{b.reference}</td>
                <td className="p-3">{b.guestName}<br /><span className="opacity-50 text-xs">{b.guestEmail}</span></td>
                <td className="p-3">{b.hotelName}<br /><span className="opacity-50 text-xs">{b.roomName}</span></td>
                <td className="p-3 opacity-70 text-xs">{formatDate(b.checkIn)} → {formatDate(b.checkOut)}</td>
                <td className="p-3">${b.total}</td>
                <td className="p-3">
                  <select value={b.status} onChange={(e) => updateBookingStatus(b.id, e.target.value as BookingStatus)} className="border border-stone-200 rounded-lg px-2 py-1 text-xs">
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs opacity-50">Latest booking placed {bookings[0] ? formatDateTime(bookings[0].createdAt) : '—'}</p>
    </div>
  );
}

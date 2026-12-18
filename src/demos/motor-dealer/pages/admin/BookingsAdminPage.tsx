import { useState } from 'react';
import { Search, CalendarCheck } from 'lucide-react';
import { useStore } from '@/demos/motor-dealer/hooks/useStore';
import { Badge } from '@/shared/ui';
import { formatDate } from '@/shared/utils/format';
import type { BookingStatus } from '@/demos/motor-dealer/types';

const STATUS_VARIANT: Record<BookingStatus, 'info' | 'warning' | 'success' | 'danger'> = {
  requested: 'warning', confirmed: 'info', completed: 'success', cancelled: 'danger',
};

export function BookingsAdminPage() {
  const { bookings, updateBookingStatus } = useStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<BookingStatus | 'all'>('all');

  const filtered = bookings.filter((b) => {
    const matchesSearch = b.name.toLowerCase().includes(search.toLowerCase()) || b.vehicleName.toLowerCase().includes(search.toLowerCase()) || b.reference.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="text-lg font-bold text-navy-900">Test Drive Bookings ({bookings.length})</h2>
        <div className="flex items-center gap-2">
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as BookingStatus | 'all')} className="px-3 py-2 rounded-lg border border-navy-300 text-sm focus:outline-none">
            <option value="all">All statuses</option>
            <option value="requested">Requested</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search bookings..." aria-label="Search bookings" className="pl-8 pr-3 py-2 rounded-lg border border-navy-300 text-sm w-56 focus:outline-none" />
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-navy-200 p-10 text-center text-sm text-navy-500">
          <CalendarCheck className="w-8 h-8 text-navy-300 mx-auto mb-3" />
          No test drive bookings {bookings.length > 0 ? 'match your filters' : 'yet'}.
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-navy-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-navy-50 text-navy-500 text-xs uppercase tracking-wide">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Reference</th>
                <th className="text-left px-4 py-3 font-medium">Customer</th>
                <th className="text-left px-4 py-3 font-medium hidden sm:table-cell">Vehicle</th>
                <th className="text-left px-4 py-3 font-medium hidden md:table-cell">Preferred Date</th>
                <th className="text-left px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100">
              {filtered.map((b) => (
                <tr key={b.id} className="hover:bg-navy-50/50">
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-navy-900">{b.reference}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-navy-900">{b.name}</p>
                    <p className="text-xs text-navy-400">{b.phone}</p>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell text-navy-600">{b.vehicleName}</td>
                  <td className="px-4 py-3 hidden md:table-cell text-navy-500 text-xs">{formatDate(b.preferredDate)} · {b.location}</td>
                  <td className="px-4 py-3">
                    <select
                      value={b.status}
                      onChange={(e) => updateBookingStatus(b.id, e.target.value as BookingStatus)}
                      className="text-xs rounded border-none bg-transparent focus:outline-none mr-1"
                    >
                      <option value="requested">Requested</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                    <Badge variant={STATUS_VARIANT[b.status]}>{b.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="text-xs text-navy-400 mt-3">
        Showing {filtered.length} of {bookings.length} bookings. All data is fictional demo data.
      </p>
    </div>
  );
}

import { useState } from 'react';
import { Search, Mail, Phone } from 'lucide-react';
import { useStore } from '@/demos/motor-dealer/hooks/useStore';
import { Badge } from '@/shared/ui';
import { formatDate } from '@/shared/utils/format';

export function CustomersAdminPage() {
  const { customers, bookings, enquiries } = useStore();
  const [search, setSearch] = useState('');

  const filtered = customers.filter(
    (c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="text-lg font-bold text-navy-900">Customers ({customers.length})</h2>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search customers..." aria-label="Search customers" className="pl-8 pr-3 py-2 rounded-lg border border-navy-300 text-sm w-56 focus:outline-none" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c) => {
          const customerBookings = bookings.filter((b) => b.email.toLowerCase() === c.email.toLowerCase());
          const customerEnquiries = enquiries.filter((e) => e.email.toLowerCase() === c.email.toLowerCase());
          return (
            <div key={c.id} className="bg-white rounded-xl border border-navy-200 p-5">
              <p className="font-semibold text-navy-900">{c.name}</p>
              <p className="text-xs text-navy-400 flex items-center gap-1 mt-1"><Mail className="w-3 h-3" /> {c.email}</p>
              <p className="text-xs text-navy-400 flex items-center gap-1 mt-0.5"><Phone className="w-3 h-3" /> {c.phone}</p>
              <p className="text-xs text-navy-400 mt-2">Customer since {formatDate(c.createdAt)}</p>
              <div className="flex gap-2 mt-3">
                <Badge variant="info">{customerBookings.length} test drive{customerBookings.length !== 1 ? 's' : ''}</Badge>
                <Badge>{customerEnquiries.length} enquir{customerEnquiries.length !== 1 ? 'ies' : 'y'}</Badge>
              </div>
            </div>
          );
        })}
      </div>
      {filtered.length === 0 && <p className="text-center py-8 text-navy-400">No customers found.</p>}
    </div>
  );
}

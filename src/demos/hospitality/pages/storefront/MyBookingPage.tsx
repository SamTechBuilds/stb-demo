import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, CheckCircle2 } from 'lucide-react';
import { useStore } from '@/demos/hospitality/hooks/useStore';
import { STY, fraunces } from '@/demos/hospitality/layouts/StorefrontLayout';
import { Input } from '@/shared/ui/Input';
import { formatDate } from '@/shared/utils/format';

export function MyBookingPage() {
  const { bookings } = useStore();
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get('ref') ?? '');
  const [searched, setSearched] = useState(!!params.get('ref'));

  const booking = bookings.find((b) => b.reference.toLowerCase() === query.trim().toLowerCase());

  return (
    <div className="max-w-2xl mx-auto px-5 sm:px-8 pt-28 pb-16">
      <h1 className="text-3xl mb-6" style={fraunces}>Find your booking</h1>
      <form onSubmit={(e) => { e.preventDefault(); setSearched(true); }} className="flex gap-3 mb-8">
        <div className="flex-1">
          <Input label="" placeholder="Enter booking reference, e.g. STY-7F2A91" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <button type="submit" className="px-5 rounded-xl text-white font-semibold flex items-center gap-2" style={{ backgroundColor: STY.ink }}><Search className="w-4 h-4" /> Find</button>
      </form>

      {searched && !booking && <p className="text-sm opacity-60">No booking found with that reference. Try STY-7F2A91 (seeded demo booking).</p>}

      {booking && (
        <div className="p-6 rounded-2xl border bg-white" style={{ borderColor: STY.line }}>
          <div className="flex items-center gap-2 mb-4" style={{ color: STY.gold }}>
            <CheckCircle2 className="w-5 h-5" />
            <span className="font-semibold capitalize">{booking.status}</span>
          </div>
          <p className="text-xl mb-1" style={fraunces}>{booking.hotelName}</p>
          <p className="opacity-70 mb-4">{booking.roomName}</p>
          <div className="grid grid-cols-2 gap-4 text-sm mb-4">
            <div><p className="opacity-60">Check-in</p><p className="font-semibold">{formatDate(booking.checkIn)}</p></div>
            <div><p className="opacity-60">Check-out</p><p className="font-semibold">{formatDate(booking.checkOut)}</p></div>
            <div><p className="opacity-60">Guests</p><p className="font-semibold">{booking.guests}</p></div>
            <div><p className="opacity-60">Nights</p><p className="font-semibold">{booking.nights}</p></div>
          </div>
          <div className="pt-4 border-t flex justify-between font-bold text-lg" style={{ borderColor: STY.line }}>
            <span>Total</span><span>${booking.total}</span>
          </div>
          <p className="text-xs opacity-50 mt-4">Reference: {booking.reference}</p>
        </div>
      )}
    </div>
  );
}

import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, CheckCircle2 } from 'lucide-react';
import { useStore } from '@/demos/travel/hooks/useStore';
import { TM, playfair } from '@/demos/travel/layouts/StorefrontLayout';
import { Input } from '@/shared/ui/Input';

export function MyBookingPage() {
  const { bookings } = useStore();
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get('ref') ?? '');
  const [searched, setSearched] = useState(!!params.get('ref'));

  const booking = bookings.find((b) => b.reference.toLowerCase() === query.trim().toLowerCase());

  return (
    <div className="max-w-2xl mx-auto px-5 sm:px-8 pt-28 pb-16">
      <h1 className="text-3xl mb-6" style={playfair}>Find your booking</h1>
      <form onSubmit={(e) => { e.preventDefault(); setSearched(true); }} className="flex gap-3 mb-8">
        <div className="flex-1">
          <Input label="" placeholder="Enter booking reference, e.g. TM-5G8K2N" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <button type="submit" className="px-5 rounded-xl text-white font-semibold flex items-center gap-2" style={{ backgroundColor: TM.ink }}><Search className="w-4 h-4" /> Find</button>
      </form>

      {searched && !booking && <p className="text-sm opacity-60">No booking found with that reference. Try TM-5G8K2N (seeded demo booking).</p>}

      {booking && (
        <div className="p-6 rounded-2xl border bg-white" style={{ borderColor: TM.line }}>
          <div className="flex items-center gap-2 mb-4" style={{ color: TM.terracotta }}>
            <CheckCircle2 className="w-5 h-5" />
            <span className="font-semibold capitalize">{booking.status.replace('-', ' ')}</span>
          </div>
          <p className="text-xl mb-1" style={playfair}>{booking.tripName}</p>
          <div className="grid grid-cols-2 gap-4 text-sm my-4">
            <div><p className="opacity-60">Travelers</p><p className="font-semibold">{booking.travelers}</p></div>
            <div><p className="opacity-60">Preferred Month</p><p className="font-semibold">{booking.preferredMonth}</p></div>
          </div>
          <div className="pt-4 border-t flex justify-between font-bold text-lg" style={{ borderColor: TM.line }}>
            <span>Est. Total</span><span>${booking.total.toLocaleString()}</span>
          </div>
          <p className="text-xs opacity-50 mt-4">Reference: {booking.reference}</p>
        </div>
      )}
    </div>
  );
}

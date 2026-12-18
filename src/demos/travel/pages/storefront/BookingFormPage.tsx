import { useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '@/demos/travel/hooks/useStore';
import { TM, playfair } from '@/demos/travel/layouts/StorefrontLayout';
import { Input } from '@/shared/ui/Input';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function BookingFormPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { getTrip, createBooking } = useStore();
  const trip = getTrip(slug ?? '');

  const [form, setForm] = useState({
    travelers: 2, preferredMonth: 'August',
    travelerName: '', travelerEmail: '', travelerPhone: '', notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const total = useMemo(() => (trip ? trip.pricePerPerson * form.travelers : 0), [trip, form.travelers]);

  if (!trip) {
    return (
      <div className="max-w-3xl mx-auto px-5 pt-32 pb-16 text-center">
        <p className="text-lg mb-4">Trip not found.</p>
        <button onClick={() => navigate('/travel/trips')} className="underline">Browse trips</button>
      </div>
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!form.travelerName.trim()) next.travelerName = 'Name is required';
    if (!/^\S+@\S+\.\S+$/.test(form.travelerEmail)) next.travelerEmail = 'Valid email required';
    if (!form.travelerPhone.trim()) next.travelerPhone = 'Phone is required';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    const booking = createBooking({ tripId: trip!.id, ...form });
    navigate(`/travel/booking?ref=${booking.reference}`);
  }

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 pt-28 pb-16 grid md:grid-cols-5 gap-10">
      <div className="md:col-span-3">
        <h1 className="text-3xl mb-1" style={playfair}>Request to book</h1>
        <p className="opacity-60 mb-8">{trip.name} · {trip.region}</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1.5">Travelers</label>
              <select value={form.travelers} onChange={(e) => setForm({ ...form, travelers: Number(e.target.value) })} className="w-full px-4 py-3 rounded-xl border text-sm" style={{ borderColor: TM.line }}>
                {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} traveler{n > 1 ? 's' : ''}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5">Preferred Month</label>
              <select value={form.preferredMonth} onChange={(e) => setForm({ ...form, preferredMonth: e.target.value })} className="w-full px-4 py-3 rounded-xl border text-sm" style={{ borderColor: TM.line }}>
                {MONTHS.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
          </div>
          <Input label="Full Name" value={form.travelerName} onChange={(e) => setForm({ ...form, travelerName: e.target.value })} error={errors.travelerName} />
          <Input label="Email" type="email" value={form.travelerEmail} onChange={(e) => setForm({ ...form, travelerEmail: e.target.value })} error={errors.travelerEmail} />
          <Input label="Phone" value={form.travelerPhone} onChange={(e) => setForm({ ...form, travelerPhone: e.target.value })} error={errors.travelerPhone} />
          <div>
            <label className="block text-sm font-semibold mb-1.5">Notes (optional)</label>
            <textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full px-4 py-3 rounded-xl border text-sm" style={{ borderColor: TM.line }} />
          </div>
          <button type="submit" className="w-full py-3.5 rounded-full text-white font-semibold" style={{ backgroundColor: TM.terracotta }}>Submit Request — ${total.toLocaleString()}</button>
        </form>
      </div>
      <div className="md:col-span-2">
        <div className="p-5 rounded-2xl border bg-white" style={{ borderColor: TM.line }}>
          <img src={trip.heroImage} alt={trip.name} className="w-full h-36 object-cover rounded-xl mb-4" />
          <p style={playfair} className="text-lg mb-1">{trip.name}</p>
          <p className="text-sm opacity-60 mb-4">{trip.durationDays} days · {trip.difficulty}</p>
          <div className="flex justify-between text-sm mb-1"><span className="opacity-60">${trip.pricePerPerson.toLocaleString()} × {form.travelers} travelers</span><span>${total.toLocaleString()}</span></div>
          <div className="flex justify-between font-bold text-lg pt-3 mt-3 border-t" style={{ borderColor: TM.line }}><span>Est. Total</span><span>${total.toLocaleString()}</span></div>
        </div>
      </div>
    </div>
  );
}

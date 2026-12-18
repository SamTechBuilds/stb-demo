import { useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '@/demos/hospitality/hooks/useStore';
import { STY, fraunces } from '@/demos/hospitality/layouts/StorefrontLayout';
import { Input } from '@/shared/ui/Input';

function todayPlus(n: number) {
  const d = new Date(Date.now() + n * 86400000);
  return d.toISOString().slice(0, 10);
}

export function BookingFormPage() {
  const { slug, roomId } = useParams();
  const navigate = useNavigate();
  const { getHotel, createBooking } = useStore();
  const hotel = getHotel(slug ?? '');
  const room = hotel?.rooms.find((r) => r.id === roomId);

  const [form, setForm] = useState({
    checkIn: todayPlus(14), checkOut: todayPlus(17), guests: 2,
    guestName: '', guestEmail: '', guestPhone: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const nights = useMemo(() => {
    const a = new Date(form.checkIn).getTime();
    const b = new Date(form.checkOut).getTime();
    return Math.max(1, Math.round((b - a) / 86400000));
  }, [form.checkIn, form.checkOut]);

  if (!hotel || !room) {
    return (
      <div className="max-w-3xl mx-auto px-5 pt-32 pb-16 text-center">
        <p className="text-lg mb-4">Room not found.</p>
        <button onClick={() => navigate('/hospitality/hotels')} className="underline">Browse hotels</button>
      </div>
    );
  }

  const total = nights * room.pricePerNight;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!form.guestName.trim()) next.guestName = 'Name is required';
    if (!/^\S+@\S+\.\S+$/.test(form.guestEmail)) next.guestEmail = 'Valid email required';
    if (!form.guestPhone.trim()) next.guestPhone = 'Phone is required';
    if (new Date(form.checkOut) <= new Date(form.checkIn)) next.checkOut = 'Check-out must be after check-in';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    const booking = createBooking({
      hotelId: hotel!.id, roomId: room!.id, checkIn: form.checkIn, checkOut: form.checkOut, guests: form.guests,
      guestName: form.guestName, guestEmail: form.guestEmail, guestPhone: form.guestPhone,
    });
    navigate(`/hospitality/booking?ref=${booking.reference}`);
  }

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 pt-28 pb-16 grid md:grid-cols-5 gap-10">
      <div className="md:col-span-3">
        <h1 className="text-3xl mb-1" style={fraunces}>Reserve your stay</h1>
        <p className="opacity-60 mb-8">{hotel.name} · {room.name}</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Check-in" type="date" value={form.checkIn} onChange={(e) => setForm({ ...form, checkIn: e.target.value })} />
            <Input label="Check-out" type="date" value={form.checkOut} onChange={(e) => setForm({ ...form, checkOut: e.target.value })} error={errors.checkOut} />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5">Guests</label>
            <select value={form.guests} onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })} className="w-full px-4 py-3 rounded-xl border text-sm" style={{ borderColor: STY.line }}>
              {Array.from({ length: room.maxGuests }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n} guest{n > 1 ? 's' : ''}</option>)}
            </select>
          </div>
          <Input label="Full Name" value={form.guestName} onChange={(e) => setForm({ ...form, guestName: e.target.value })} error={errors.guestName} />
          <Input label="Email" type="email" value={form.guestEmail} onChange={(e) => setForm({ ...form, guestEmail: e.target.value })} error={errors.guestEmail} />
          <Input label="Phone" value={form.guestPhone} onChange={(e) => setForm({ ...form, guestPhone: e.target.value })} error={errors.guestPhone} />
          <button type="submit" className="w-full py-3.5 rounded-full text-white font-semibold" style={{ backgroundColor: STY.ink }}>Confirm Reservation — ${total}</button>
        </form>
      </div>
      <div className="md:col-span-2">
        <div className="p-5 rounded-2xl border bg-white" style={{ borderColor: STY.line }}>
          <img src={room.image} alt={room.name} className="w-full h-36 object-cover rounded-xl mb-4" />
          <p style={fraunces} className="text-lg mb-1">{room.name}</p>
          <p className="text-sm opacity-60 mb-4">{room.size} · Up to {room.maxGuests} guests</p>
          <div className="flex justify-between text-sm mb-1"><span className="opacity-60">${room.pricePerNight} × {nights} nights</span><span>${total}</span></div>
          <div className="flex justify-between font-bold text-lg pt-3 mt-3 border-t" style={{ borderColor: STY.line }}><span>Total</span><span>${total}</span></div>
        </div>
      </div>
    </div>
  );
}

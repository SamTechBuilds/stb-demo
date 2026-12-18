import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CalendarCheck } from 'lucide-react';
import { useStore } from '@/demos/motor-dealer/hooks/useStore';
import { LOCATIONS } from '@/demos/motor-dealer/data';
import { MD, serif } from '@/demos/motor-dealer/layouts/StorefrontLayout';

export function TestDrivePage() {
  const { vehicles, createBooking } = useStore();
  const [params] = useSearchParams();
  const preselectedVehicle = params.get('vehicle') ?? '';

  const [form, setForm] = useState({
    vehicleId: preselectedVehicle,
    name: '', email: '', phone: '',
    preferredDate: '', location: LOCATIONS[0].name, notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<{ reference: string } | null>(null);

  const availableVehicles = vehicles.filter((v) => v.status !== 'sold');

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.vehicleId) next.vehicleId = 'Select a vehicle';
    if (!form.name.trim()) next.name = 'Name is required';
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email';
    if (!form.phone.trim()) next.phone = 'Phone is required';
    if (!form.preferredDate) next.preferredDate = 'Select a preferred date';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const vehicle = vehicles.find((v) => v.id === form.vehicleId);
    const booking = createBooking({
      vehicleId: form.vehicleId,
      vehicleName: vehicle?.name ?? 'Unspecified',
      name: form.name, email: form.email, phone: form.phone,
      preferredDate: form.preferredDate, location: form.location, notes: form.notes,
    });
    setConfirmed({ reference: booking.reference });
  };

  const inputStyle = { backgroundColor: MD.panel, border: `1px solid ${MD.border}` };

  if (confirmed) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'rgba(16,185,129,0.15)', color: '#34d399' }}>
          <CalendarCheck className="w-7 h-7" />
        </div>
        <h1 className="text-2xl text-white mb-2" style={serif}>Test Drive Requested</h1>
        <p className="text-sm text-white/50 mb-4">
          This is a demo — no real booking was made, but your request has been recorded. Our team would confirm your slot by phone or email.
        </p>
        <p className="text-xs text-white/40 mb-1">Your reference number</p>
        <p className="font-mono text-lg font-bold mb-6" style={{ color: MD.accentLight }}>{confirmed.reference}</p>
        <button
          onClick={() => setConfirmed(null)}
          className="px-5 py-2.5 rounded-full text-sm font-semibold text-white"
          style={{ backgroundColor: MD.accent }}
        >
          Book Another Test Drive
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl mb-2" style={serif}>Book a Test Drive</h1>
      <p className="text-sm text-white/50 mb-8">Choose a vehicle, pick a location and date — we'll confirm the rest.</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="td-vehicle" className="block text-sm text-white/60 mb-1.5">Vehicle</label>
          <select
            id="td-vehicle"
            value={form.vehicleId}
            onChange={(e) => setForm({ ...form, vehicleId: e.target.value })}
            className="w-full px-3 py-2.5 rounded-lg text-sm text-white focus:outline-none"
            style={inputStyle}
            aria-invalid={Boolean(errors.vehicleId)}
          >
            <option value="">Select a vehicle</option>
            {availableVehicles.map((v) => (
              <option key={v.id} value={v.id}>{v.name} — {v.year} ({v.condition})</option>
            ))}
          </select>
          {errors.vehicleId && <p className="text-xs text-red-400 mt-1">{errors.vehicleId}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="td-name" className="block text-sm text-white/60 mb-1.5">Full Name</label>
            <input
              id="td-name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2.5 rounded-lg text-sm text-white focus:outline-none"
              style={inputStyle}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="td-phone" className="block text-sm text-white/60 mb-1.5">Phone</label>
            <input
              id="td-phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-3 py-2.5 rounded-lg text-sm text-white focus:outline-none"
              style={inputStyle}
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="td-email" className="block text-sm text-white/60 mb-1.5">Email</label>
          <input
            id="td-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-3 py-2.5 rounded-lg text-sm text-white focus:outline-none"
            style={inputStyle}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="td-date" className="block text-sm text-white/60 mb-1.5">Preferred Date</label>
            <input
              id="td-date"
              type="date"
              value={form.preferredDate}
              onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
              className="w-full px-3 py-2.5 rounded-lg text-sm text-white focus:outline-none"
              style={inputStyle}
              aria-invalid={Boolean(errors.preferredDate)}
            />
            {errors.preferredDate && <p className="text-xs text-red-400 mt-1">{errors.preferredDate}</p>}
          </div>
          <div>
            <label htmlFor="td-location" className="block text-sm text-white/60 mb-1.5">Location</label>
            <select
              id="td-location"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full px-3 py-2.5 rounded-lg text-sm text-white focus:outline-none"
              style={inputStyle}
            >
              {LOCATIONS.map((l) => <option key={l.id} value={l.name}>{l.name}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="td-notes" className="block text-sm text-white/60 mb-1.5">Notes (optional)</label>
          <textarea
            id="td-notes"
            rows={3}
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            className="w-full px-3 py-2.5 rounded-lg text-sm text-white focus:outline-none resize-none"
            style={inputStyle}
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: MD.accent }}
        >
          Request Test Drive
        </button>
      </form>
    </div>
  );
}

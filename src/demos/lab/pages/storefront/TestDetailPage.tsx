import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useStore } from '@/demos/lab/hooks/useStore';
import { LOCATIONS } from '@/demos/lab/data';
import { Input } from '@/shared/ui';
import { LC } from '@/demos/lab/layouts/StorefrontLayout';

export function TestDetailPage() {
  const { slug } = useParams();
  const { getTest, createBooking } = useStore();
  const test = slug ? getTest(slug) : undefined;

  const [form, setForm] = useState({ patientName: '', patientEmail: '', patientPhone: '', locationId: LOCATIONS[0].id, preferredDate: '', preferredTime: '8:00 AM' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<{ reference: string } | null>(null);

  if (!test) {
    return <div className="max-w-xl mx-auto px-4 py-24 text-center"><p className="opacity-60">Test not found.</p><Link to="/lab/tests" className="underline text-sm mt-2 inline-block">Back to Tests</Link></div>;
  }

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    const next: Record<string, string> = {};
    if (!form.patientName.trim()) next.patientName = 'Name is required';
    if (!form.patientEmail.trim() || !/^\S+@\S+\.\S+$/.test(form.patientEmail)) next.patientEmail = 'Enter a valid email';
    if (!form.patientPhone.trim()) next.patientPhone = 'Phone is required';
    if (!form.preferredDate) next.preferredDate = 'Select a preferred date';
    setErrors(next);
    if (Object.keys(next).length) return;
    const location = LOCATIONS.find((l) => l.id === form.locationId)!;
    const booking = createBooking({
      testId: test.id,
      testName: test.name,
      patientName: form.patientName,
      patientEmail: form.patientEmail,
      patientPhone: form.patientPhone,
      locationId: location.id,
      locationName: location.name,
      preferredDate: form.preferredDate,
      preferredTime: form.preferredTime,
    });
    setConfirmed({ reference: booking.reference });
  };

  if (confirmed) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <Check className="w-12 h-12 mx-auto mb-4" style={{ color: LC.blue }} />
        <h1 className="text-2xl font-bold mb-2">Test Booked</h1>
        <p className="opacity-60 mb-1">Your booking reference:</p>
        <p className="font-mono text-lg font-semibold mb-6">{confirmed.reference}</p>
        <p className="text-sm bg-amber-50 border border-amber-200 rounded p-3 mb-6">Demo booking — no real sample collection has been scheduled.</p>
        <Link to="/lab/results" className="underline text-sm">Check My Results</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 grid md:grid-cols-5 gap-10">
      <div className="md:col-span-2">
        <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: LC.blue }}>{test.category}</p>
        <h1 className="text-2xl font-bold mb-3">{test.name}</h1>
        <p className="opacity-70 mb-5">{test.description}</p>
        <dl className="space-y-2 text-sm border-t pt-4" style={{ borderColor: LC.line }}>
          <div className="flex justify-between"><dt className="opacity-60">Sample Type</dt><dd className="font-medium">{test.sampleType}</dd></div>
          <div className="flex justify-between"><dt className="opacity-60">Turnaround</dt><dd className="font-medium">{test.turnaround}</dd></div>
          <div className="flex justify-between"><dt className="opacity-60">Fasting</dt><dd className="font-medium">{test.fastingRequired ? 'Required (8–12 hrs)' : 'Not required'}</dd></div>
          <div className="flex justify-between"><dt className="opacity-60">Price</dt><dd className="font-medium">${test.price}</dd></div>
        </dl>
        <p className="text-sm font-semibold mt-5 mb-2">Parameters Measured</p>
        <div className="flex flex-wrap gap-2">
          {test.parameters.map((p) => <span key={p} className="text-xs px-2.5 py-1" style={{ backgroundColor: LC.blueTint, color: LC.blue }}>{p}</span>)}
        </div>
      </div>

      <div className="md:col-span-3 p-6 border" style={{ borderColor: LC.line }}>
        <h2 className="text-lg font-semibold mb-5">Book This Test</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <Input label="Full Name" value={form.patientName} onChange={(e) => set('patientName', e.target.value)} error={errors.patientName} />
          <Input label="Phone" value={form.patientPhone} onChange={(e) => set('patientPhone', e.target.value)} error={errors.patientPhone} />
          <Input label="Email" type="email" value={form.patientEmail} onChange={(e) => set('patientEmail', e.target.value)} error={errors.patientEmail} />
          <Input label="Preferred Date" type="date" value={form.preferredDate} onChange={(e) => set('preferredDate', e.target.value)} error={errors.preferredDate} />
          <div>
            <label className="block text-sm font-medium mb-1.5" htmlFor="lc-loc">Collection Center</label>
            <select id="lc-loc" value={form.locationId} onChange={(e) => set('locationId', e.target.value)} className="w-full border px-3 py-2 text-sm" style={{ borderColor: LC.line }}>
              {LOCATIONS.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5" htmlFor="lc-time">Preferred Time</label>
            <select id="lc-time" value={form.preferredTime} onChange={(e) => set('preferredTime', e.target.value)} className="w-full border px-3 py-2 text-sm" style={{ borderColor: LC.line }}>
              {['7:00 AM', '8:00 AM', '9:30 AM', '11:00 AM', '2:00 PM'].map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>
        <button onClick={handleSubmit} className="w-full py-3 text-sm font-semibold text-white" style={{ backgroundColor: LC.blue }}>Book Test (Demo)</button>
      </div>
    </div>
  );
}

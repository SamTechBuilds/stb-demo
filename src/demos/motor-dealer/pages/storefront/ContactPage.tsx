import { useState } from 'react';
import { MapPin, Phone, Clock, CheckCircle2 } from 'lucide-react';
import { useStore } from '@/demos/motor-dealer/hooks/useStore';
import { LOCATIONS } from '@/demos/motor-dealer/data';
import { MD, serif } from '@/demos/motor-dealer/layouts/StorefrontLayout';

export function ContactPage() {
  const { submitEnquiry } = useStore();
  const [form, setForm] = useState({ name: '', email: '', phone: '', interestedIn: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<{ reference: string } | null>(null);

  const inputStyle = { backgroundColor: MD.panel, border: `1px solid ${MD.border}` };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email';
    if (!form.message.trim()) next.message = 'Message is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const enquiry = submitEnquiry(form);
    setConfirmed({ reference: enquiry.reference });
    setForm({ name: '', email: '', phone: '', interestedIn: '', message: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl mb-10" style={serif}>Locations &amp; Enquiries</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        {LOCATIONS.map((loc) => (
          <div key={loc.id} className="rounded-xl p-5" style={{ backgroundColor: MD.panel, border: `1px solid ${MD.border}` }}>
            <h3 className="text-white font-semibold mb-3">{loc.name}</h3>
            <div className="space-y-2 text-sm text-white/55">
              <p className="flex items-start gap-2"><MapPin className="w-4 h-4 shrink-0 mt-0.5" /> {loc.address}, {loc.city}</p>
              <p className="flex items-center gap-2"><Phone className="w-4 h-4 shrink-0" /> {loc.phone}</p>
              <p className="flex items-center gap-2"><Clock className="w-4 h-4 shrink-0" /> {loc.hours}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-xl">
        {confirmed ? (
          <div className="rounded-xl p-8 text-center" style={{ backgroundColor: MD.panel, border: `1px solid ${MD.border}` }}>
            <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'rgba(16,185,129,0.15)', color: '#34d399' }}>
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h2 className="text-xl text-white mb-2" style={serif}>Enquiry Received</h2>
            <p className="text-sm text-white/50 mb-4">This is a demo — no message was actually sent, but it's been recorded.</p>
            <p className="text-xs text-white/40 mb-1">Your reference number</p>
            <p className="font-mono text-lg font-bold mb-6" style={{ color: MD.accentLight }}>{confirmed.reference}</p>
            <button onClick={() => setConfirmed(null)} className="px-5 py-2.5 rounded-full text-sm font-semibold text-white" style={{ backgroundColor: MD.accent }}>
              Send Another Enquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="text-lg text-white font-semibold mb-2">Send a Dealership Enquiry</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="ct-name" className="block text-sm text-white/60 mb-1.5">Name</label>
                <input id="ct-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2.5 rounded-lg text-sm text-white focus:outline-none" style={inputStyle} aria-invalid={Boolean(errors.name)} />
                {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="ct-phone" className="block text-sm text-white/60 mb-1.5">Phone (optional)</label>
                <input id="ct-phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3 py-2.5 rounded-lg text-sm text-white focus:outline-none" style={inputStyle} />
              </div>
            </div>
            <div>
              <label htmlFor="ct-email" className="block text-sm text-white/60 mb-1.5">Email</label>
              <input id="ct-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2.5 rounded-lg text-sm text-white focus:outline-none" style={inputStyle} aria-invalid={Boolean(errors.email)} />
              {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="ct-interest" className="block text-sm text-white/60 mb-1.5">Interested In (optional)</label>
              <input id="ct-interest" value={form.interestedIn} onChange={(e) => setForm({ ...form, interestedIn: e.target.value })} placeholder="e.g. Alcova Vantis, trade-in options..." className="w-full px-3 py-2.5 rounded-lg text-sm text-white placeholder:text-white/30 focus:outline-none" style={inputStyle} />
            </div>
            <div>
              <label htmlFor="ct-message" className="block text-sm text-white/60 mb-1.5">Message</label>
              <textarea id="ct-message" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-3 py-2.5 rounded-lg text-sm text-white focus:outline-none resize-none" style={inputStyle} aria-invalid={Boolean(errors.message)} />
              {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message}</p>}
            </div>
            <button type="submit" className="px-6 py-3 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90" style={{ backgroundColor: MD.accent }}>
              Send Enquiry
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

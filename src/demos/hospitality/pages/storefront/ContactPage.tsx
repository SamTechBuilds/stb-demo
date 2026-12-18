import { useState } from 'react';
import { useStore } from '@/demos/hospitality/hooks/useStore';
import { STY, fraunces } from '@/demos/hospitality/layouts/StorefrontLayout';
import { Input } from '@/shared/ui/Input';

export function ContactPage() {
  const { submitEnquiry } = useStore();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    submitEnquiry(form);
    setSent(true);
  }

  return (
    <div className="max-w-xl mx-auto px-5 sm:px-8 pt-28 pb-16">
      <h1 className="text-3xl mb-2" style={fraunces}>Plan something bespoke</h1>
      <p className="opacity-70 mb-8">Private buyouts, celebrations, or a stay tailored to you — our concierge team will follow up.</p>
      {sent ? (
        <div className="p-6 rounded-2xl" style={{ backgroundColor: STY.navyTint }}>
          <p className="font-semibold mb-1">Enquiry received</p>
          <p className="text-sm opacity-70">Thank you, {form.name || 'friend'} — our demo concierge team will be in touch shortly.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <div>
            <label className="block text-sm font-semibold mb-1.5">Message</label>
            <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded-xl border text-sm" style={{ borderColor: STY.line }} />
          </div>
          <button type="submit" className="px-6 py-3 rounded-full text-white font-semibold" style={{ backgroundColor: STY.ink }}>Send Enquiry</button>
        </form>
      )}
    </div>
  );
}

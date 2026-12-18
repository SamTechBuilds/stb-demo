import { useState } from 'react';
import { TM, playfair } from '@/demos/travel/layouts/StorefrontLayout';
import { Input } from '@/shared/ui/Input';

export function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  return (
    <div className="max-w-xl mx-auto px-5 sm:px-8 pt-28 pb-16">
      <h1 className="text-3xl mb-2" style={playfair}>Talk to a trip expert</h1>
      <p className="opacity-70 mb-8">Not sure which journey fits? Tell us what you're after and a destination specialist will follow up.</p>
      {sent ? (
        <div className="p-6 rounded-2xl" style={{ backgroundColor: TM.sand }}>
          <p className="font-semibold mb-1">Message sent</p>
          <p className="text-sm opacity-70">Thanks, {form.name || 'friend'} — our demo team will be in touch shortly.</p>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
          <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <div>
            <label className="block text-sm font-semibold mb-1.5">Message</label>
            <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded-xl border text-sm" style={{ borderColor: TM.line }} />
          </div>
          <button type="submit" className="px-6 py-3 rounded-full text-white font-semibold" style={{ backgroundColor: TM.ink }}>Send Message</button>
        </form>
      )}
    </div>
  );
}

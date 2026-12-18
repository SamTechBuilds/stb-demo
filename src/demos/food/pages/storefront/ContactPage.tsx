import { useState } from 'react';
import { FO } from '@/demos/food/layouts/StorefrontLayout';
import { Input } from '@/shared/ui/Input';

export function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-14">
      <h1 className="text-3xl font-extrabold mb-2">Get in Touch</h1>
      <p className="opacity-60 mb-8">Questions about an order or partnering a restaurant with FoodOrder? Send us a note.</p>
      {sent ? (
        <div className="p-6 rounded-2xl" style={{ backgroundColor: FO.redTint }}>
          <p className="font-bold mb-1">Message sent</p>
          <p className="text-sm opacity-70">Thanks, {form.name || 'friend'} — our demo support team will get back to you shortly.</p>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
          <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <div>
            <label className="block text-sm font-semibold mb-1.5">Message</label>
            <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded-xl border text-sm" style={{ borderColor: FO.line }} />
          </div>
          <button type="submit" className="px-6 py-3 rounded-full text-white font-bold" style={{ backgroundColor: FO.red }}>Send Message</button>
        </form>
      )}
    </div>
  );
}

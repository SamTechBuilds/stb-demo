import { useState } from 'react';
import { Check } from 'lucide-react';
import { useStore } from '@/demos/clinic/hooks/useStore';
import { Input } from '@/shared/ui';
import { CF } from '@/demos/clinic/layouts/StorefrontLayout';

export function ContactPage() {
  const { submitEnquiry } = useStore();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<{ reference: string } | null>(null);
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email';
    if (!form.message.trim()) next.message = 'Please enter a message';
    setErrors(next);
    if (Object.keys(next).length) return;
    const enq = submitEnquiry(form);
    setConfirmed({ reference: enq.reference });
  };

  if (confirmed) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <Check className="w-12 h-12 mx-auto mb-4" style={{ color: CF.teal }} />
        <h1 className="text-2xl font-bold mb-2">Message Sent</h1>
        <p className="opacity-60 mb-1">Your reference number:</p>
        <p className="font-mono text-lg font-semibold mb-6">{confirmed.reference}</p>
        <p className="text-sm bg-amber-50 border border-amber-200 rounded p-3">Demo only — this does not reach a real clinic.</p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold mb-2">Contact Us</h1>
      <p className="opacity-60 mb-8">General questions — not for urgent medical concerns. In a medical emergency, contact local emergency services.</p>
      <div className="space-y-4 p-6 rounded-2xl border" style={{ borderColor: CF.line, backgroundColor: CF.card }}>
        <Input label="Full Name" value={form.name} onChange={(e) => set('name', e.target.value)} error={errors.name} />
        <Input label="Email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} error={errors.email} />
        <Input label="Phone (optional)" value={form.phone} onChange={(e) => set('phone', e.target.value)} />
        <div>
          <label className="block text-sm font-medium mb-1.5" htmlFor="cf-contact-msg">Message</label>
          <textarea id="cf-contact-msg" rows={4} value={form.message} onChange={(e) => set('message', e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" style={{ borderColor: errors.message ? '#dc2626' : CF.line }} />
          {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
        </div>
        <button onClick={handleSubmit} className="w-full py-3 rounded-full text-sm font-semibold text-white" style={{ backgroundColor: CF.teal }}>Send Message</button>
      </div>
    </div>
  );
}

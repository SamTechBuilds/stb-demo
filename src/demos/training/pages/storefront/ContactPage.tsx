import { useState } from 'react';
import { Check } from 'lucide-react';
import { useStore } from '@/demos/training/hooks/useStore';
import { Input } from '@/shared/ui';
import { SB, serif } from '@/demos/training/layouts/StorefrontLayout';

export function ContactPage() {
  const { submitEnquiry } = useStore();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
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
        <Check className="w-12 h-12 mx-auto mb-4" style={{ color: SB.gold }} />
        <h1 className="text-2xl mb-2" style={serif}>Message Sent</h1>
        <p className="mb-1" style={{ color: SB.muted }}>Your reference number:</p>
        <p className="font-mono text-lg font-semibold mb-6">{confirmed.reference}</p>
        <p className="text-sm bg-amber-50 border border-amber-200 rounded p-3 text-stone-800">Demo only — this does not reach a real company.</p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-14">
      <h1 className="text-3xl mb-2" style={serif}>Contact Us</h1>
      <p className="mb-8" style={{ color: SB.muted }}>Questions about classes or billing.</p>
      <div className="space-y-4 p-6" style={{ backgroundColor: SB.card, border: `1px solid ${SB.line}` }}>
        <Input label="Full Name" value={form.name} onChange={(e) => set('name', e.target.value)} error={errors.name} />
        <Input label="Email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} error={errors.email} />
        <div>
          <label className="block text-sm font-medium mb-1.5" htmlFor="sb-msg">Message</label>
          <textarea id="sb-msg" rows={4} value={form.message} onChange={(e) => set('message', e.target.value)} className="w-full border px-3 py-2 text-sm bg-transparent" style={{ borderColor: errors.message ? '#dc2626' : SB.line }} />
          {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
        </div>
        <button onClick={handleSubmit} className="w-full py-3 text-xs uppercase tracking-[0.15em] font-semibold" style={{ backgroundColor: SB.gold, color: '#1a1611' }}>Send Message</button>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Check } from 'lucide-react';
import { useStore } from '@/demos/construction/hooks/useStore';
import { SECTORS } from '@/demos/construction/data';
import { Input } from '@/shared/ui';
import { BC, condensed } from '@/demos/construction/layouts/StorefrontLayout';

const BUDGETS = ['Under $5M', '$5M–$10M', '$10M–$25M', '$25M–$50M', '$50M+'];

export function ContactPage() {
  const { submitQuote } = useStore();
  const [form, setForm] = useState({ companyName: '', contactName: '', email: '', phone: '', projectType: SECTORS[0], budget: BUDGETS[0], details: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<{ reference: string } | null>(null);
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    const next: Record<string, string> = {};
    if (!form.companyName.trim()) next.companyName = 'Company name is required';
    if (!form.contactName.trim()) next.contactName = 'Contact name is required';
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email';
    if (!form.phone.trim()) next.phone = 'Phone is required';
    if (!form.details.trim()) next.details = 'Please describe your project';
    setErrors(next);
    if (Object.keys(next).length) return;
    const quote = submitQuote(form);
    setConfirmed({ reference: quote.reference });
  };

  if (confirmed) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <Check className="w-12 h-12 mx-auto mb-4" style={{ color: BC.orange }} />
        <h1 className="text-2xl uppercase mb-2" style={condensed}>Request Received</h1>
        <p className="opacity-60 mb-1">Your reference number:</p>
        <p className="font-mono text-lg font-semibold mb-6">{confirmed.reference}</p>
        <p className="text-sm bg-amber-50 border border-amber-200 rounded p-3">Demo request — this does not reach a real construction firm.</p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-14">
      <h1 className="text-3xl uppercase mb-2" style={condensed}>Request a Quote</h1>
      <p className="opacity-60 mb-8">Tell us about your project and a representative will follow up.</p>
      <div className="space-y-4 p-6" style={{ border: `3px solid ${BC.line}` }}>
        <Input label="Company Name" value={form.companyName} onChange={(e) => set('companyName', e.target.value)} error={errors.companyName} />
        <Input label="Contact Name" value={form.contactName} onChange={(e) => set('contactName', e.target.value)} error={errors.contactName} />
        <div className="grid grid-cols-2 gap-4">
          <Input label="Email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} error={errors.email} />
          <Input label="Phone" value={form.phone} onChange={(e) => set('phone', e.target.value)} error={errors.phone} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5" htmlFor="bc-sector">Project Type</label>
            <select id="bc-sector" value={form.projectType} onChange={(e) => set('projectType', e.target.value)} className="w-full border px-3 py-2 text-sm" style={{ borderColor: BC.line }}>
              {SECTORS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5" htmlFor="bc-budget">Estimated Budget</label>
            <select id="bc-budget" value={form.budget} onChange={(e) => set('budget', e.target.value)} className="w-full border px-3 py-2 text-sm" style={{ borderColor: BC.line }}>
              {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5" htmlFor="bc-details">Project Details</label>
          <textarea id="bc-details" rows={4} value={form.details} onChange={(e) => set('details', e.target.value)} className="w-full border px-3 py-2 text-sm" style={{ borderColor: errors.details ? '#dc2626' : BC.line }} />
          {errors.details && <p className="text-xs text-red-600 mt-1">{errors.details}</p>}
        </div>
        <button onClick={handleSubmit} className="w-full py-3 text-sm font-bold uppercase" style={{ backgroundColor: BC.orange, color: '#fff' }}>Submit Request</button>
      </div>
    </div>
  );
}

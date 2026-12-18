import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useStore } from '@/demos/wholesale/hooks/useStore';
import { Button, Input } from '@/shared/ui';
import { mono } from '@/demos/wholesale/layouts/StorefrontLayout';

export function ContactPage() {
  const { submitEnquiry } = useStore();
  const [form, setForm] = useState({ companyName: '', contactPerson: '', email: '', phone: '', productName: '', quantity: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<{ reference: string } | null>(null);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.companyName.trim()) next.companyName = 'Company name is required';
    if (!form.contactPerson.trim()) next.contactPerson = 'Contact person is required';
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email';
    if (!form.productName.trim()) next.productName = 'Product or category is required';
    if (!form.quantity.trim() || Number(form.quantity) <= 0) next.quantity = 'Enter a valid quantity';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const enquiry = submitEnquiry({ ...form, quantity: Number(form.quantity), phone: form.phone });
    setConfirmed({ reference: enquiry.reference });
  };

  if (confirmed) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Enquiry Received</h1>
        <p className="text-slate-500 mb-1">Your reference number:</p>
        <p className="text-xl font-bold mb-6" style={mono}>{confirmed.reference}</p>
        <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded p-3">Demo only — our procurement desk will follow up within 1 business day (simulated).</p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Bulk Quantity Enquiry</h1>
      <p className="text-sm text-slate-500 mb-6">For custom quantities, special pricing or terms outside standard tiers, submit your requirement below.</p>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white border border-slate-200 rounded p-6">
        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Company Name *" value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} error={errors.companyName} />
          <Input label="Contact Person *" value={form.contactPerson} onChange={(e) => setForm({ ...form, contactPerson: e.target.value })} error={errors.contactPerson} />
          <Input label="Email *" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={errors.email} />
          <Input label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <Input label="Product / Category *" value={form.productName} onChange={(e) => setForm({ ...form, productName: e.target.value })} error={errors.productName} />
          <Input label="Quantity Required *" type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} error={errors.quantity} />
        </div>
        <div>
          <label htmlFor="ws-ct-msg" className="block text-sm font-medium text-slate-700 mb-1.5">Additional Requirements</label>
          <textarea id="ws-ct-msg" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
        </div>
        <Button type="submit" className="w-full">Submit Enquiry</Button>
      </form>
    </div>
  );
}

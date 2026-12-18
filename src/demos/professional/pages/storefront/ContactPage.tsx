import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useStore } from '@/demos/professional/hooks/useStore';
import { PC, serif } from '@/demos/professional/layouts/StorefrontLayout';
import { Input } from '@/shared/ui/Input';
import { Select } from '@/shared/ui/Select';

export function ContactPage() {
  const { services, submitLead } = useStore();
  const location = useLocation();
  const prefill = (location.state as { serviceInterest?: string } | null)?.serviceInterest;

  const [form, setForm] = useState({
    name: '', company: '', email: '', phone: '',
    serviceInterest: prefill ?? services[0]?.name ?? '', message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!form.company.trim()) next.company = 'Company is required';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Valid email required';
    if (!form.message.trim()) next.message = 'Please describe your need';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    const lead = submitLead(form);
    setSubmitted(lead.reference);
  }

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto px-5 sm:px-8 py-24 text-center">
        <h1 className="text-3xl font-bold mb-4">Request received</h1>
        <p style={{ color: PC.muted }} className="mb-2">Thank you, {form.name}. A member of our team will follow up within one business day.</p>
        <p className="text-sm font-bold">Reference: {submitted}</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-5 sm:px-8 py-14">
      <h1 className="text-4xl mb-3" style={serif}>Request a Consultation</h1>
      <p style={{ color: PC.muted }} className="mb-10">Tell us about your challenge, and we'll connect you with the right practice lead.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={errors.name} />
          <Input label="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} error={errors.company} />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={errors.email} />
          <Input label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>
        <Select
          label="Service of Interest"
          value={form.serviceInterest}
          onChange={(e) => setForm({ ...form, serviceInterest: e.target.value })}
          options={services.map((s) => ({ value: s.name, label: s.name }))}
        />
        <div>
          <label className="block text-sm font-semibold mb-1.5">Tell us about your challenge</label>
          <textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 border-2 text-sm" style={{ borderColor: errors.message ? '#dc2626' : PC.ink }} />
          {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
        </div>
        <button type="submit" className="w-full py-3.5 font-bold text-white" style={{ backgroundColor: PC.ink }}>Submit Request</button>
      </form>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '@/demos/operations/hooks/useStore';
import { ST, functional } from '@/demos/operations/layouts/StorefrontLayout';
import { CATEGORIES } from '@/demos/operations/data';
import { Input } from '@/shared/ui/Input';
import { Select } from '@/shared/ui/Select';
import type { TicketCategory, TicketPriority } from '@/demos/operations/types';

const PRIORITIES: TicketPriority[] = ['low', 'medium', 'high', 'critical'];

export function SubmitTicketPage() {
  const { submitTicket } = useStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    subject: '', description: '', category: CATEGORIES[0] as TicketCategory, priority: 'medium' as TicketPriority,
    requesterName: '', requesterEmail: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!form.subject.trim()) next.subject = 'Subject is required';
    if (!form.description.trim()) next.description = 'Please describe the issue';
    if (!form.requesterName.trim()) next.requesterName = 'Name is required';
    if (!/^\S+@\S+\.\S+$/.test(form.requesterEmail)) next.requesterEmail = 'Valid email required';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    const ticket = submitTicket(form);
    navigate(`/operations/track?ref=${ticket.reference}`);
  }

  return (
    <div className="max-w-2xl mx-auto px-5 sm:px-8 py-14">
      <h1 className="text-3xl font-bold mb-2" style={functional}>Submit a Ticket</h1>
      <p style={{ color: ST.muted }} className="mb-8">Our service desk will triage and assign your request based on category and priority.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} error={errors.subject} />
        <div>
          <label className="block text-sm font-semibold mb-1.5">Description</label>
          <textarea rows={5} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-4 py-3 rounded-xl border text-sm" style={{ borderColor: errors.description ? '#dc2626' : ST.line }} />
          {errors.description && <p className="text-xs text-red-600 mt-1">{errors.description}</p>}
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Select label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as TicketCategory })} options={CATEGORIES.map((c) => ({ value: c, label: c }))} />
          <Select label="Priority" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as TicketPriority })} options={PRIORITIES.map((p) => ({ value: p, label: p[0].toUpperCase() + p.slice(1) }))} />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Your Name" value={form.requesterName} onChange={(e) => setForm({ ...form, requesterName: e.target.value })} error={errors.requesterName} />
          <Input label="Your Email" type="email" value={form.requesterEmail} onChange={(e) => setForm({ ...form, requesterEmail: e.target.value })} error={errors.requesterEmail} />
        </div>
        <button type="submit" className="w-full py-3.5 rounded-xl font-bold text-white" style={{ backgroundColor: ST.ink }}>Submit Ticket</button>
      </form>
    </div>
  );
}

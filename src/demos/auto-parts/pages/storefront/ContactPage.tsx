import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Button, Input } from '@/shared/ui';
import { useStore } from '@/demos/auto-parts/hooks/useStore';

export function ContactPage() {
  const { submitEnquiry } = useStore();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [confirmed, setConfirmed] = useState<{ reference: string } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!form.email.trim()) next.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email';
    if (!form.message.trim()) next.message = 'Message is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const enquiry = submitEnquiry(form);
    setConfirmed({ reference: enquiry.reference });
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  if (confirmed) {
    return (
      <div className="container-app py-16">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto text-center bg-white rounded-xl border border-navy-200 p-8"
        >
          <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h2 className="font-display text-xl font-bold text-navy-900 mb-2">Message Received</h2>
          <p className="text-sm text-navy-500 mb-4">
            This is a demo — no message was actually sent, but your enquiry has been recorded.
          </p>
          <p className="text-xs text-navy-400 mb-1">Your reference number</p>
          <p className="font-mono text-lg font-bold text-accent-600 mb-6">{confirmed.reference}</p>
          <Button onClick={() => setConfirmed(null)}>Send Another Message</Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container-app py-8">
      <div className="text-center mb-10">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-navy-900 mb-2">
          Contact Us
        </h1>
        <p className="text-navy-500">Get in touch with our demo support team</p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-700 mb-8 max-w-2xl mx-auto flex items-start gap-2">
        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
        <span>This is a demo contact page. No messages will be sent or received.</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {/* Contact cards */}
        <div className="space-y-4">
          {[
            { icon: Phone, title: 'Phone (Demo)', detail: '+91 98765 00000', sub: 'Mon-Sat, 9am-6pm' },
            { icon: Mail, title: 'Email (Demo)', detail: 'info@demo.store', sub: 'Response within 24h' },
            { icon: MapPin, title: 'Location (Demo)', detail: 'Metro City, India', sub: 'Fictional location' },
            { icon: Clock, title: 'Business Hours', detail: 'Mon - Sat: 9am - 6pm', sub: 'Sunday closed' },
          ].map((c) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl border border-navy-200 p-4 flex gap-3"
            >
              <div className="w-10 h-10 rounded-lg bg-accent-50 flex items-center justify-center shrink-0">
                <c.icon className="w-5 h-5 text-accent-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-navy-900">{c.title}</p>
                <p className="text-sm text-navy-600">{c.detail}</p>
                <p className="text-xs text-navy-400">{c.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Form */}
        <div className="lg:col-span-2">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl border border-navy-200 p-6"
          >
            <h2 className="font-semibold text-navy-900 mb-4">Send a Message (Demo)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <Input
                label="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                error={errors.name}
              />
              <Input
                label="Email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                error={errors.email}
              />
            </div>
            <div className="mb-4">
              <Input
                label="Subject"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="How can we help?"
              />
            </div>
            <div className="mb-4">
              <label className="text-sm font-medium text-navy-700 block mb-1.5">Message</label>
              <textarea
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Your message..."
                className="w-full rounded-lg border border-navy-300 px-3 py-2 text-sm text-navy-900 placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-accent-500/40 focus:border-accent-500"
              />
              {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
            </div>
            <Button type="submit" size="lg">
              <Send className="w-4 h-4" /> Send Message
            </Button>
          </motion.form>
        </div>
      </div>
    </div>
  );
}

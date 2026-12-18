import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, FileText } from 'lucide-react';

const IC = { forge: '#E8540C', carbon: '#0C0C0C' } as const;

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSent(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const inputBase = 'w-full px-3 py-2.5 border-2 border-zinc-200 text-sm bg-white focus:outline-none focus:border-zinc-900 transition-colors';

  return (
    <div>
      {/* Header */}
      <section style={{ background: IC.carbon }} className="py-14">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
            <p className="font-mono text-xs tracking-[0.3em] uppercase mb-3" style={{ color: IC.forge }}>Contact</p>
            <h1 className="text-3xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', system-ui" }}>Get In Touch</h1>
            <p className="text-zinc-400 max-w-xl mt-3">Reach out to our sales and engineering team for product enquiries, quotations or technical support.</p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Contact info sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400 mb-4">Contact Information</p>
              <div className="space-y-5">
                {[
                  { icon: MapPin, label: 'Head Office', text: 'Plot 42, SIDCO Industrial Estate,\nCoimbatore, Tamil Nadu 641021' },
                  { icon: Phone, label: 'Phone', text: '+91 422 XXX XXXX' },
                  { icon: Mail, label: 'Email', text: 'sales@industryconnect-demo.in' },
                  { icon: Clock, label: 'Business Hours', text: 'Mon – Sat: 9:00 AM – 6:00 PM IST\nSunday: Closed' },
                ].map((item) => (
                  <div key={item.label} className="flex gap-3">
                    <div className="w-8 h-8 border-2 border-zinc-200 flex items-center justify-center shrink-0 mt-0.5">
                      <item.icon className="w-4 h-4 text-zinc-500" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-zinc-900">{item.label}</p>
                      <p className="text-sm text-zinc-500 whitespace-pre-line">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-2 p-4" style={{ borderColor: IC.forge }}>
              <p className="text-sm font-semibold text-zinc-900 mb-1">Need a quotation?</p>
              <p className="text-sm text-zinc-600 mb-3">Use our RFQ form for detailed product and pricing enquiries.</p>
              <Link to="/manufacturing/rfq" className="text-sm font-semibold flex items-center gap-1" style={{ color: IC.forge }}>
                <FileText className="w-3.5 h-3.5" /> Go to RFQ Form
              </Link>
            </div>

            <p className="text-[10px] text-zinc-400 font-mono">All contact details are fictional for this demonstration.</p>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            {sent ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
                <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
                <h2 className="text-xl font-bold text-zinc-900 mb-2" style={{ fontFamily: "'Space Grotesk', system-ui" }}>Message Sent</h2>
                <p className="text-zinc-500 mb-4">Thank you for reaching out. Our team will respond within 1 business day.</p>
                <div className="border-2 border-amber-300 bg-amber-50 p-3 text-sm text-amber-800 font-mono max-w-md mx-auto mb-4">
                  Demo — no real message has been sent.
                </div>
                <button onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }} className="text-sm font-semibold" style={{ color: IC.forge }}>
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <div>
                <p className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400 mb-4">Send us a message</p>
                <div className="border-2 border-amber-300 bg-amber-50 p-3 text-sm text-amber-800 font-mono mb-5">
                  Demo form — no real message will be sent.
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ic-ct-name" className="block text-sm text-zinc-600 mb-1 font-medium">Name *</label>
                      <input id="ic-ct-name" type="text" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} required className={inputBase} />
                    </div>
                    <div>
                      <label htmlFor="ic-ct-email" className="block text-sm text-zinc-600 mb-1 font-medium">Email *</label>
                      <input id="ic-ct-email" type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} required className={inputBase} />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ic-ct-phone" className="block text-sm text-zinc-600 mb-1 font-medium">Phone</label>
                      <input id="ic-ct-phone" type="tel" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} className={inputBase} />
                    </div>
                    <div>
                      <label htmlFor="ic-ct-subject" className="block text-sm text-zinc-600 mb-1 font-medium">Subject</label>
                      <input id="ic-ct-subject" type="text" value={form.subject} onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))} className={inputBase} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="ic-ct-message" className="block text-sm text-zinc-600 mb-1 font-medium">Message *</label>
                    <textarea id="ic-ct-message" value={form.message} onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))} required rows={5} className={inputBase} />
                  </div>
                  <button
                    type="submit"
                    className="px-8 py-3 text-white font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"
                    style={{ background: IC.forge }}
                  >
                    <Send className="w-4 h-4" /> Send Message
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

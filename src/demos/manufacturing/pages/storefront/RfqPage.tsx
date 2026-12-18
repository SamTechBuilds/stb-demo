import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';
import { useManufacturingStore } from '../../hooks/useManufacturingStore';
import { CATEGORIES } from '../../data/products';

const IC = { forge: '#E8540C', carbon: '#0C0C0C' } as const;

interface FormData {
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  industry: string;
  productCategory: string;
  productName: string;
  quantity: string;
  unit: string;
  deliveryLocation: string;
  deliveryTimeline: string;
  technicalRequirements: string;
  additionalNotes: string;
}

const INDUSTRIES = ['Automotive', 'Aerospace', 'Electrical', 'Construction', 'Packaging', 'Textile', 'Other'];

export function RfqPage() {
  const [searchParams] = useSearchParams();
  const { submitRfq } = useManufacturingStore();
  const [submitted, setSubmitted] = useState(false);
  const [rfqNumber, setRfqNumber] = useState('');

  const prefilledProduct = searchParams.get('product') || '';

  const [form, setForm] = useState<FormData>({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    industry: '',
    productCategory: '',
    productName: prefilledProduct,
    quantity: '',
    unit: 'pieces',
    deliveryLocation: '',
    deliveryTimeline: '',
    technicalRequirements: '',
    additionalNotes: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const validate = (): boolean => {
    const e: typeof errors = {};
    if (!form.companyName.trim()) e.companyName = 'Company name is required';
    if (!form.contactPerson.trim()) e.contactPerson = 'Contact person is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    if (!form.productName.trim()) e.productName = 'Product or requirement is required';
    if (!form.quantity.trim()) e.quantity = 'Quantity is required';
    if (!form.deliveryLocation.trim()) e.deliveryLocation = 'Delivery location is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;

    const rfq = submitRfq({
      companyName: form.companyName,
      contactPerson: form.contactPerson,
      email: form.email,
      phone: form.phone,
      industry: form.industry,
      productCategory: form.productCategory,
      productName: form.productName,
      quantity: Number(form.quantity) || 1,
      unit: form.unit,
      deliveryLocation: form.deliveryLocation,
      deliveryTimeline: form.deliveryTimeline,
      technicalRequirements: form.technicalRequirements,
      additionalNotes: form.additionalNotes,
    });

    setRfqNumber(rfq.rfqNumber);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const update = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}>
          <CheckCircle className="w-14 h-14 text-emerald-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-zinc-900 mb-2" style={{ fontFamily: "'Space Grotesk', system-ui" }}>
            RFQ Submitted
          </h1>
          <p className="text-zinc-500 mb-2">Your reference number:</p>
          <p className="text-2xl font-bold font-mono mb-6" style={{ color: IC.forge }}>{rfqNumber}</p>
          <p className="text-sm text-zinc-500 mb-6">
            Our engineering team will review your requirements and respond within 24–48 business hours.
          </p>
          <div className="border-2 border-amber-300 bg-amber-50 p-4 text-sm text-amber-800 font-mono mb-6">
            Simulated submission — no real quotation request has been sent.
          </div>
          <button
            onClick={() => { setSubmitted(false); setForm({ companyName: '', contactPerson: '', email: '', phone: '', industry: '', productCategory: '', productName: '', quantity: '', unit: 'pieces', deliveryLocation: '', deliveryTimeline: '', technicalRequirements: '', additionalNotes: '' }); }}
            className="text-sm font-semibold" style={{ color: IC.forge }}
          >
            Submit Another RFQ
          </button>
        </motion.div>
      </div>
    );
  }

  const inputBase = 'w-full px-3 py-2.5 border-2 text-sm bg-white focus:outline-none transition-colors';
  const inputOk = 'border-zinc-200 focus:border-zinc-900';
  const inputErr = 'border-red-400 focus:border-red-500';
  const inputClass = (field: keyof FormData) => `${inputBase} ${errors[field] ? inputErr : inputOk}`;

  return (
    <div>
      {/* Header */}
      <section style={{ background: IC.carbon }} className="py-14">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
            <p className="font-mono text-xs tracking-[0.3em] uppercase mb-3" style={{ color: IC.forge }}>RFQ</p>
            <h1 className="text-3xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', system-ui" }}>
              Request for Quotation
            </h1>
            <p className="text-zinc-400 max-w-xl mt-3">
              Fill in your requirements and our engineering team will provide pricing, lead time and delivery details.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 py-10">
        <div className="border-2 border-amber-300 bg-amber-50 p-3 text-sm text-amber-800 font-mono mb-6">
          Demo form — submissions are stored locally in your browser. No real quotation will be generated.
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Company details */}
          <fieldset>
            <legend className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400 mb-4 pb-2 border-b-2 border-zinc-900 block w-full">
              Company Details
            </legend>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="rfq-company" className="block text-sm text-zinc-600 mb-1 font-medium">Company Name *</label>
                <input id="rfq-company" type="text" value={form.companyName} onChange={(e) => update('companyName', e.target.value)} className={inputClass('companyName')} />
                {errors.companyName && <p className="text-xs text-red-500 mt-1 font-mono">{errors.companyName}</p>}
              </div>
              <div>
                <label htmlFor="rfq-contact" className="block text-sm text-zinc-600 mb-1 font-medium">Contact Person *</label>
                <input id="rfq-contact" type="text" value={form.contactPerson} onChange={(e) => update('contactPerson', e.target.value)} className={inputClass('contactPerson')} />
                {errors.contactPerson && <p className="text-xs text-red-500 mt-1 font-mono">{errors.contactPerson}</p>}
              </div>
              <div>
                <label htmlFor="rfq-email" className="block text-sm text-zinc-600 mb-1 font-medium">Email *</label>
                <input id="rfq-email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} className={inputClass('email')} />
                {errors.email && <p className="text-xs text-red-500 mt-1 font-mono">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="rfq-phone" className="block text-sm text-zinc-600 mb-1 font-medium">Phone *</label>
                <input id="rfq-phone" type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} className={inputClass('phone')} />
                {errors.phone && <p className="text-xs text-red-500 mt-1 font-mono">{errors.phone}</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="rfq-industry" className="block text-sm text-zinc-600 mb-1 font-medium">Industry</label>
                <select id="rfq-industry" value={form.industry} onChange={(e) => update('industry', e.target.value)} className={inputClass('industry')}>
                  <option value="">Select Industry</option>
                  {INDUSTRIES.map((ind) => <option key={ind} value={ind}>{ind}</option>)}
                </select>
              </div>
            </div>
          </fieldset>

          {/* Product requirements */}
          <fieldset>
            <legend className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400 mb-4 pb-2 border-b-2 border-zinc-900 block w-full">
              Product Requirements
            </legend>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="rfq-category" className="block text-sm text-zinc-600 mb-1 font-medium">Product Category</label>
                <select id="rfq-category" value={form.productCategory} onChange={(e) => update('productCategory', e.target.value)} className={inputClass('productCategory')}>
                  <option value="">Select Category</option>
                  {CATEGORIES.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="rfq-product" className="block text-sm text-zinc-600 mb-1 font-medium">Product / Requirement *</label>
                <input id="rfq-product" type="text" value={form.productName} onChange={(e) => update('productName', e.target.value)} className={inputClass('productName')} placeholder="e.g. 5-Axis CNC Milling Centre" />
                {errors.productName && <p className="text-xs text-red-500 mt-1 font-mono">{errors.productName}</p>}
              </div>
              <div>
                <label htmlFor="rfq-qty" className="block text-sm text-zinc-600 mb-1 font-medium">Quantity *</label>
                <input id="rfq-qty" type="number" min="1" value={form.quantity} onChange={(e) => update('quantity', e.target.value)} className={inputClass('quantity')} />
                {errors.quantity && <p className="text-xs text-red-500 mt-1 font-mono">{errors.quantity}</p>}
              </div>
              <div>
                <label htmlFor="rfq-unit" className="block text-sm text-zinc-600 mb-1 font-medium">Unit</label>
                <select id="rfq-unit" value={form.unit} onChange={(e) => update('unit', e.target.value)} className={inputClass('unit')}>
                  <option value="pieces">Pieces</option>
                  <option value="sets">Sets</option>
                  <option value="kg">Kilograms</option>
                  <option value="metres">Metres</option>
                  <option value="lots">Lots</option>
                </select>
              </div>
            </div>
          </fieldset>

          {/* Delivery */}
          <fieldset>
            <legend className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400 mb-4 pb-2 border-b-2 border-zinc-900 block w-full">
              Delivery
            </legend>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="rfq-location" className="block text-sm text-zinc-600 mb-1 font-medium">Delivery Location *</label>
                <input id="rfq-location" type="text" value={form.deliveryLocation} onChange={(e) => update('deliveryLocation', e.target.value)} className={inputClass('deliveryLocation')} placeholder="City, State" />
                {errors.deliveryLocation && <p className="text-xs text-red-500 mt-1 font-mono">{errors.deliveryLocation}</p>}
              </div>
              <div>
                <label htmlFor="rfq-timeline" className="block text-sm text-zinc-600 mb-1 font-medium">Preferred Timeline</label>
                <input id="rfq-timeline" type="text" value={form.deliveryTimeline} onChange={(e) => update('deliveryTimeline', e.target.value)} className={inputClass('deliveryTimeline')} placeholder="e.g. Within 8 weeks" />
              </div>
            </div>
          </fieldset>

          {/* Technical */}
          <fieldset>
            <legend className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400 mb-4 pb-2 border-b-2 border-zinc-900 block w-full">
              Technical Details
            </legend>
            <div className="space-y-4">
              <div>
                <label htmlFor="rfq-tech" className="block text-sm text-zinc-600 mb-1 font-medium">Technical Requirements / Specifications</label>
                <textarea id="rfq-tech" value={form.technicalRequirements} onChange={(e) => update('technicalRequirements', e.target.value)} rows={4} className={inputClass('technicalRequirements')} placeholder="Materials, tolerances, surface finish, standards, drawings reference..." />
              </div>
              <div>
                <label htmlFor="rfq-notes" className="block text-sm text-zinc-600 mb-1 font-medium">Additional Notes</label>
                <textarea id="rfq-notes" value={form.additionalNotes} onChange={(e) => update('additionalNotes', e.target.value)} rows={3} className={inputClass('additionalNotes')} placeholder="Any other information..." />
              </div>
            </div>
          </fieldset>

          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3 text-white font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            style={{ background: IC.forge }}
          >
            <Send className="w-4 h-4" /> Submit RFQ
          </button>
        </form>
      </div>
    </div>
  );
}

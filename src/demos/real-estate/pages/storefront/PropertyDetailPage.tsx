import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Check, Bed, Bath, Ruler, Heart } from 'lucide-react';
import { useStore } from '@/demos/real-estate/hooks/useStore';
import { AGENTS } from '@/demos/real-estate/data';
import { Input } from '@/shared/ui';
import { formatCurrency } from '@/shared/utils/format';
import { PH, dmSerif } from '@/demos/real-estate/layouts/StorefrontLayout';

export function PropertyDetailPage() {
  const { slug } = useParams();
  const { getProperty, submitInquiry, toggleFavorite, isFavorite } = useStore();
  const property = slug ? getProperty(slug) : undefined;
  const agent = property ? AGENTS.find((a) => a.id === property.agentId) : undefined;

  const [activeImg, setActiveImg] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', phone: '', preferredDate: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<{ reference: string } | null>(null);

  if (!property || !agent) {
    return <div className="pt-28 max-w-xl mx-auto px-4 py-24 text-center"><p className="opacity-60">Property not found.</p><Link to="/real-estate/listings" className="underline text-sm mt-2 inline-block">Back to Listings</Link></div>;
  }

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email';
    if (!form.phone.trim()) next.phone = 'Phone is required';
    if (!form.preferredDate) next.preferredDate = 'Select a preferred date';
    setErrors(next);
    if (Object.keys(next).length) return;
    const inquiry = submitInquiry({ propertyId: property.id, propertyTitle: property.title, name: form.name, email: form.email, phone: form.phone, preferredDate: form.preferredDate, message: form.message });
    setConfirmed({ reference: inquiry.reference });
  };

  if (confirmed) {
    return (
      <div className="pt-28 max-w-md mx-auto px-4 py-24 text-center">
        <Check className="w-12 h-12 mx-auto mb-4" style={{ color: PH.bronze }} />
        <h1 className="text-2xl mb-2" style={dmSerif}>Viewing Requested</h1>
        <p className="opacity-60 mb-1">Your reference number:</p>
        <p className="font-mono text-lg font-semibold mb-6">{confirmed.reference}</p>
        <p className="text-sm bg-amber-50 border border-amber-200 rounded p-3 mb-6 text-stone-800">Demo request — no real viewing has been scheduled.</p>
        <Link to="/real-estate/listings" className="underline text-sm" style={{ color: PH.bronze }}>Back to Listings</Link>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <div className="relative h-[60vh]">
        <img src={property.images[activeImg]} alt={property.title} className="w-full h-full object-cover" />
        <button onClick={() => toggleFavorite(property.id)} className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(21,19,15,0.6)' }}>
          <Heart className="w-5 h-5" fill={isFavorite(property.id) ? PH.bronze : 'none'} color={isFavorite(property.id) ? PH.bronze : PH.cream} />
        </button>
        {property.images.length > 1 && (
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
            {property.images.map((_, i) => <button key={i} onClick={() => setActiveImg(i)} className="w-2 h-2 rounded-full" style={{ backgroundColor: i === activeImg ? PH.bronze : 'rgba(239,233,219,0.4)' }} />)}
          </div>
        )}
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 grid md:grid-cols-5 gap-10">
        <div className="md:col-span-3">
          <p className="text-xs uppercase tracking-wide mb-2 opacity-60">{property.city} · {property.neighborhood}</p>
          <h1 className="text-3xl mb-3" style={dmSerif}>{property.title}</h1>
          <p className="text-xl mb-5" style={{ color: PH.bronze }}>{formatCurrency(property.price)}{property.status === 'for-rent' ? ' /mo' : ''}</p>
          <div className="flex gap-6 text-sm opacity-70 mb-6">
            <span className="flex items-center gap-1.5"><Bed className="w-4 h-4" /> {property.beds} beds</span>
            <span className="flex items-center gap-1.5"><Bath className="w-4 h-4" /> {property.baths} baths</span>
            <span className="flex items-center gap-1.5"><Ruler className="w-4 h-4" /> {property.sqft.toLocaleString()} sqft</span>
          </div>
          <p className="opacity-80 mb-6">{property.description}</p>
          <h2 className="mb-3" style={dmSerif}>Features</h2>
          <div className="flex flex-wrap gap-2 mb-6">
            {property.features.map((f) => <span key={f} className="text-xs px-3 py-1.5" style={{ border: `1px solid ${PH.line}` }}>{f}</span>)}
          </div>
          <div className="flex items-center gap-4 pt-4" style={{ borderTop: `1px solid ${PH.line}` }}>
            <img src={agent.image} alt={agent.name} className="w-12 h-12 rounded-full object-cover" />
            <div><p style={dmSerif}>{agent.name}</p><p className="text-xs opacity-60">{agent.title}</p></div>
          </div>
        </div>

        <div className="md:col-span-2 p-6 h-fit" style={{ border: `1px solid ${PH.line}` }}>
          <h2 className="mb-5" style={dmSerif}>Schedule a Viewing</h2>
          <div className="space-y-4 mb-4">
            <Input label="Full Name" value={form.name} onChange={(e) => set('name', e.target.value)} error={errors.name} />
            <Input label="Email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} error={errors.email} />
            <Input label="Phone" value={form.phone} onChange={(e) => set('phone', e.target.value)} error={errors.phone} />
            <Input label="Preferred Date" type="date" value={form.preferredDate} onChange={(e) => set('preferredDate', e.target.value)} error={errors.preferredDate} />
            <div>
              <label className="block text-sm font-medium mb-1.5" htmlFor="ph-msg">Message (optional)</label>
              <textarea id="ph-msg" rows={3} value={form.message} onChange={(e) => set('message', e.target.value)} className="w-full border px-3 py-2 text-sm bg-transparent" style={{ borderColor: PH.line }} />
            </div>
          </div>
          <button onClick={handleSubmit} className="w-full py-3 text-xs uppercase tracking-[0.15em] font-semibold" style={{ backgroundColor: PH.bronze, color: PH.ink }}>Request Viewing (Demo)</button>
        </div>
      </div>
    </div>
  );
}

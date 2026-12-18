import { useParams, Link, useNavigate } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { useStore } from '@/demos/professional/hooks/useStore';
import { PC, serif } from '@/demos/professional/layouts/StorefrontLayout';

export function ServiceDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { services } = useStore();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-20 text-center">
        <p className="text-lg mb-4">Service not found.</p>
        <button onClick={() => navigate('/professional/services')} className="underline">Browse services</button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-14">
      <p className="text-xs uppercase tracking-wider mb-3" style={{ color: PC.muted }}>Service</p>
      <h1 className="text-4xl sm:text-5xl mb-6" style={serif}>{service.name}</h1>
      <p className="text-lg max-w-2xl mb-10" style={{ color: PC.muted }}>{service.description}</p>

      <div className="grid md:grid-cols-2 gap-10 mb-12">
        <div>
          <h2 className="font-bold mb-4">What we deliver</h2>
          <ul className="space-y-3">
            {service.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-2 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: PC.accent }} /> {d}</li>
            ))}
          </ul>
        </div>
      </div>

      <Link to="/professional/contact" state={{ serviceInterest: service.name }} className="inline-flex items-center gap-2 px-7 py-3.5 font-bold text-white" style={{ backgroundColor: PC.ink }}>
        Discuss this with our team <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

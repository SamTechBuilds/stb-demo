import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useStore } from '@/demos/professional/hooks/useStore';
import { PC } from '@/demos/professional/layouts/StorefrontLayout';

export function ServicesPage() {
  const { services } = useStore();
  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
      <h1 className="text-4xl font-bold mb-10">Services</h1>
      <div className="divide-y-2" style={{ borderColor: PC.ink }}>
        {services.map((s) => (
          <Link key={s.id} to={`/professional/service/${s.slug}`} className="flex items-center justify-between py-8 group">
            <div className="max-w-2xl">
              <p className="text-2xl font-bold mb-2 group-hover:underline">{s.name}</p>
              <p style={{ color: PC.muted }}>{s.summary}</p>
            </div>
            <ArrowRight className="w-6 h-6 shrink-0" />
          </Link>
        ))}
      </div>
    </div>
  );
}

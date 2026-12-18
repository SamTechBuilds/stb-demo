import { useStore } from '@/demos/professional/hooks/useStore';
import { PC } from '@/demos/professional/layouts/StorefrontLayout';

export function CaseStudiesPage() {
  const { caseStudies } = useStore();
  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
      <h1 className="text-4xl font-bold mb-10">Case Studies</h1>
      <div className="grid sm:grid-cols-2 gap-10">
        {caseStudies.map((cs) => (
          <div key={cs.id}>
            <img src={cs.image} alt={cs.title} className="w-full h-48 object-cover mb-4" />
            <p className="text-xs uppercase tracking-wider mb-1" style={{ color: PC.muted }}>{cs.sector} · {cs.client}</p>
            <p className="text-xl font-bold mb-2">{cs.title}</p>
            <p className="text-sm mb-3" style={{ color: PC.muted }}>{cs.summary}</p>
            <p className="text-sm font-bold border-t-2 pt-3" style={{ borderColor: PC.ink }}>{cs.result}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

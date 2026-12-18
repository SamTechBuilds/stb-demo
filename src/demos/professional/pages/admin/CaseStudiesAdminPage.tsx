import { useStore } from '@/demos/professional/hooks/useStore';

export function CaseStudiesAdminPage() {
  const { caseStudies } = useStore();
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Case Studies ({caseStudies.length})</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {caseStudies.map((cs) => (
          <div key={cs.id} className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
            <img src={cs.image} alt={cs.title} className="w-full h-28 object-cover" />
            <div className="p-4">
              <p className="font-semibold text-sm">{cs.title}</p>
              <p className="text-xs opacity-60 mt-1">{cs.client} · {cs.sector}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

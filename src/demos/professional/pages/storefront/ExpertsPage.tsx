import { useStore } from '@/demos/professional/hooks/useStore';
import { PC } from '@/demos/professional/layouts/StorefrontLayout';

export function ExpertsPage() {
  const { experts } = useStore();
  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
      <h1 className="text-4xl font-bold mb-10">Our Experts</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {experts.map((e) => (
          <div key={e.id}>
            <img src={e.image} alt={e.name} className="w-full h-56 object-cover grayscale mb-4" />
            <p className="font-bold">{e.name}</p>
            <p className="text-sm mb-2" style={{ color: PC.accent }}>{e.title}</p>
            <p className="text-sm" style={{ color: PC.muted }}>{e.bio}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useStore } from '@/demos/professional/hooks/useStore';

export function ServicesAdminPage() {
  const { services } = useStore();
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Services ({services.length})</h1>
      <div className="grid sm:grid-cols-2 gap-4">
        {services.map((s) => (
          <div key={s.id} className="bg-white rounded-2xl border border-stone-200 p-5">
            <p className="font-semibold">{s.name}</p>
            <p className="text-sm opacity-60 mt-1">{s.summary}</p>
            <p className="text-xs opacity-50 mt-2">{s.deliverables.length} deliverables listed</p>
          </div>
        ))}
      </div>
    </div>
  );
}

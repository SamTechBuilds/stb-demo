import { useStore } from '@/demos/travel/hooks/useStore';

export function TripsAdminPage() {
  const { trips } = useStore();
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Trips ({trips.length})</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {trips.map((t) => (
          <div key={t.id} className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
            <img src={t.heroImage} alt={t.name} className="w-full h-28 object-cover" />
            <div className="p-4">
              <p className="font-semibold">{t.name}</p>
              <p className="text-xs opacity-60 mb-2">{t.region} · {t.durationDays} days</p>
              <p className="text-sm font-bold">${t.pricePerPerson.toLocaleString()} pp</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

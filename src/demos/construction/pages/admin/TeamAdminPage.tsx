import { TEAM } from '@/demos/construction/data';

export function TeamAdminPage() {
  return (
    <div>
      <h2 className="text-lg font-bold text-stone-900 mb-6">Team ({TEAM.length})</h2>
      <div className="grid sm:grid-cols-4 gap-4">
        {TEAM.map((t) => (
          <div key={t.id} className="bg-white rounded-xl border border-stone-200 p-5">
            <img src={t.image} alt={t.name} className="w-16 h-16 rounded-full object-cover mb-3" />
            <p className="font-semibold">{t.name}</p>
            <p className="text-xs text-stone-500 mb-2">{t.title}</p>
            <p className="text-sm font-medium">{t.years} years experience</p>
          </div>
        ))}
      </div>
    </div>
  );
}

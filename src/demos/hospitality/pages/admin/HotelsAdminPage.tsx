import { useStore } from '@/demos/hospitality/hooks/useStore';
import { Star } from 'lucide-react';

export function HotelsAdminPage() {
  const { hotels } = useStore();
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Hotels ({hotels.length})</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {hotels.map((h) => (
          <div key={h.id} className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
            <img src={h.heroImage} alt={h.name} className="w-full h-28 object-cover" />
            <div className="p-4">
              <p className="font-semibold">{h.name}</p>
              <p className="text-xs opacity-60 mb-2">{h.location}, {h.country} · {h.rooms.length} room types</p>
              <div className="flex items-center gap-1 text-xs font-semibold"><Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {h.rating}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useStore } from '@/demos/food/hooks/useStore';
import { Star } from 'lucide-react';

export function RestaurantsAdminPage() {
  const { restaurants } = useStore();
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Restaurants ({restaurants.length})</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {restaurants.map((r) => (
          <div key={r.id} className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
            <img src={r.image} alt={r.name} className="w-full h-28 object-cover" />
            <div className="p-4">
              <p className="font-semibold">{r.name}</p>
              <p className="text-xs opacity-60 mb-2">{r.cuisine}</p>
              <div className="flex items-center gap-1 text-xs font-semibold"><Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {r.rating} · {r.deliveryTime}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useStore } from '@/demos/food/hooks/useStore';
import { formatCurrency } from '@/shared/utils/format';

export function MenuAdminPage() {
  const { menuItems, restaurants } = useStore();
  const [restaurantId, setRestaurantId] = useState(restaurants[0]?.id);
  const items = menuItems.filter((m) => m.restaurantId === restaurantId);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Menu Items</h1>
        <select value={restaurantId} onChange={(e) => setRestaurantId(e.target.value)} className="border border-stone-200 rounded-lg px-3 py-1.5 text-sm">
          {restaurants.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
        </select>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl border border-stone-200 p-4 flex gap-3">
            <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover" />
            <div>
              <p className="font-semibold text-sm">{item.name}</p>
              <p className="text-xs opacity-60">{item.category}</p>
              <p className="text-sm font-bold mt-1">{formatCurrency(item.price)}</p>
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-sm opacity-60">No menu items for this restaurant.</p>}
      </div>
    </div>
  );
}

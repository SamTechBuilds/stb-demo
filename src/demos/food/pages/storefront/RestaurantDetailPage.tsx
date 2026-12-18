import { useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Clock, Plus, Leaf, Flame } from 'lucide-react';
import { useStore } from '@/demos/food/hooks/useStore';
import { FO } from '@/demos/food/layouts/StorefrontLayout';
import { formatCurrency } from '@/shared/utils/format';

export function RestaurantDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { getRestaurant, getMenuForRestaurant, addToCart, cart } = useStore();
  const restaurant = getRestaurant(slug ?? '');
  const [added, setAdded] = useState<string | null>(null);

  const menu = useMemo(() => (restaurant ? getMenuForRestaurant(restaurant.id) : []), [restaurant, getMenuForRestaurant]);
  const categories = useMemo(() => Array.from(new Set(menu.map((m) => m.category))), [menu]);

  if (!restaurant) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-lg font-semibold mb-4">Restaurant not found.</p>
        <button onClick={() => navigate('/food/restaurants')} className="underline">Browse restaurants</button>
      </div>
    );
  }

  const otherRestaurantInCart = cart.length > 0 && cart[0].restaurantId !== restaurant.id;

  return (
    <div>
      <div className="relative">
        <img src={restaurant.image} alt={restaurant.name} className="w-full h-56 sm:h-72 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-5 left-5 right-5 text-white">
          <h1 className="text-3xl font-extrabold">{restaurant.name}</h1>
          <div className="flex items-center gap-4 text-sm font-semibold mt-1">
            <span className="flex items-center gap-1"><Star className="w-4 h-4 fill-amber-400 text-amber-400" /> {restaurant.rating}</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {restaurant.deliveryTime}</span>
            <span>Min order {formatCurrency(restaurant.minOrder)}</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        {otherRestaurantInCart && (
          <div className="mb-6 p-4 rounded-2xl text-sm" style={{ backgroundColor: FO.redTint }}>
            Adding items here will replace what's currently in your cart from another restaurant.
          </div>
        )}
        {categories.map((cat) => (
          <div key={cat} className="mb-10">
            <h2 className="text-xl font-bold mb-4">{cat}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {menu.filter((m) => m.category === cat).map((item) => (
                <div key={item.id} className="flex gap-4 p-4 rounded-2xl border bg-white" style={{ borderColor: FO.line }}>
                  <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{item.name}</p>
                      {item.veg && <Leaf className="w-3.5 h-3.5 text-emerald-600" />}
                      {item.spicy && <Flame className="w-3.5 h-3.5 text-red-500" />}
                    </div>
                    <p className="text-xs opacity-60 line-clamp-2 mb-2">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm">{formatCurrency(item.price)}</span>
                      <button
                        onClick={() => {
                          addToCart({ menuItemId: item.id, restaurantId: restaurant.id, name: item.name, price: item.price, quantity: 1 });
                          setAdded(item.id);
                          setTimeout(() => setAdded((v) => (v === item.id ? null : v)), 1200);
                        }}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold text-white"
                        style={{ backgroundColor: added === item.id ? '#16a34a' : FO.red }}
                      >
                        <Plus className="w-3.5 h-3.5" /> {added === item.id ? 'Added' : 'Add'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        <Link to="/food/cart" className="inline-block px-6 py-3 rounded-full text-white font-bold" style={{ backgroundColor: FO.ink }}>View Cart →</Link>
      </div>
    </div>
  );
}

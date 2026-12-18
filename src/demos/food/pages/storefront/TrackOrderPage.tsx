import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Circle, Search } from 'lucide-react';
import { useStore } from '@/demos/food/hooks/useStore';
import { FO } from '@/demos/food/layouts/StorefrontLayout';
import { Input } from '@/shared/ui/Input';
import { formatCurrency, formatDateTime } from '@/shared/utils/format';
import type { OrderStatus } from '@/demos/food/types';

const STEPS: { key: OrderStatus; label: string }[] = [
  { key: 'placed', label: 'Order Placed' },
  { key: 'preparing', label: 'Preparing' },
  { key: 'out-for-delivery', label: 'Out for Delivery' },
  { key: 'delivered', label: 'Delivered' },
];

export function TrackOrderPage() {
  const { orders } = useStore();
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get('ref') ?? '');
  const [searched, setSearched] = useState(!!params.get('ref'));

  const order = orders.find((o) => o.reference.toLowerCase() === query.trim().toLowerCase());
  const stepIndex = order ? STEPS.findIndex((s) => s.key === order.status) : -1;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-14">
      <h1 className="text-3xl font-extrabold mb-6">Track Your Order</h1>
      <form onSubmit={(e) => { e.preventDefault(); setSearched(true); }} className="flex gap-3 mb-8">
        <div className="flex-1">
          <Input label="" placeholder="Enter order reference, e.g. FO-A1B2C3" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <button type="submit" className="px-5 rounded-xl text-white font-bold flex items-center gap-2" style={{ backgroundColor: FO.red }}><Search className="w-4 h-4" /> Track</button>
      </form>

      {searched && !order && <p className="text-sm opacity-60">No order found with that reference. Try FO-A1B2C3 (seeded demo order).</p>}

      {order && (
        <div className="p-6 rounded-2xl border bg-white" style={{ borderColor: FO.line }}>
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="font-bold text-lg">{order.reference}</p>
              <p className="text-sm opacity-60">{order.restaurantName} · {formatDateTime(order.createdAt)}</p>
            </div>
            <p className="font-bold">{formatCurrency(order.total)}</p>
          </div>

          {order.status === 'cancelled' ? (
            <p className="text-sm font-semibold text-red-600">This order was cancelled.</p>
          ) : (
            <div className="space-y-4">
              {STEPS.map((s, i) => (
                <div key={s.key} className="flex items-center gap-3">
                  {i <= stepIndex ? <CheckCircle2 className="w-5 h-5" style={{ color: FO.red }} /> : <Circle className="w-5 h-5 opacity-30" />}
                  <span className={i <= stepIndex ? 'font-semibold' : 'opacity-50'}>{s.label}</span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 pt-6 border-t text-sm space-y-1" style={{ borderColor: FO.line }}>
            {order.items.map((i) => (
              <div key={i.menuItemId} className="flex justify-between"><span>{i.quantity}× {i.name}</span><span>{formatCurrency(i.price * i.quantity)}</span></div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

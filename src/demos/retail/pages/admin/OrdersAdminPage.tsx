import { useStore } from '@/demos/retail/hooks/useStore';
import { Badge } from '@/shared/ui';
import { formatCurrency, formatDate } from '@/shared/utils/format';
import type { OrderStatus } from '@/demos/retail/types';

const STATUS_OPTIONS: OrderStatus[] = ['placed', 'processing', 'shipped', 'delivered', 'cancelled'];

export function OrdersAdminPage() {
  const { orders, updateOrderStatus } = useStore();
  return (
    <div>
      <h2 className="text-lg font-bold text-stone-900 mb-6">Orders ({orders.length})</h2>
      <div className="space-y-3">
        {orders.map((o) => (
          <div key={o.id} className="bg-white rounded-xl border border-stone-200 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
              <div><p className="font-semibold">{o.orderNumber} — {o.customerName}</p><p className="text-xs text-stone-400">{o.customerEmail} · {formatDate(o.createdAt)}</p></div>
              <div className="flex items-center gap-2">
                <select value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value as OrderStatus)} className="text-xs rounded border border-stone-200 px-2 py-1">
                  {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <Badge variant={o.status === 'delivered' || o.status === 'shipped' ? 'success' : o.status === 'cancelled' ? 'danger' : 'warning'}>{o.status}</Badge>
              </div>
            </div>
            {o.items.map((i, n) => <p key={n} className="text-sm text-stone-600">{i.name} ({i.color}, {i.size}) × {i.quantity}</p>)}
            <div className="flex justify-between font-semibold mt-2 pt-2 border-t border-stone-100"><span>Total</span><span>{formatCurrency(o.total)}</span></div>
          </div>
        ))}
        {orders.length === 0 && <p className="text-center py-10 text-stone-400 text-sm">No orders yet.</p>}
      </div>
    </div>
  );
}

import { useStore } from '@/demos/food/hooks/useStore';
import { formatCurrency, formatDateTime } from '@/shared/utils/format';
import type { OrderStatus } from '@/demos/food/types';

const STATUSES: OrderStatus[] = ['placed', 'preparing', 'out-for-delivery', 'delivered', 'cancelled'];

export function OrdersAdminPage() {
  const { orders, updateOrderStatus } = useStore();

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Orders ({orders.length})</h1>
      <div className="bg-white rounded-2xl border border-stone-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b border-stone-200">
              <th className="p-3">Reference</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Restaurant</th>
              <th className="p-3">Total</th>
              <th className="p-3">Placed</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-b border-stone-100 last:border-0">
                <td className="p-3 font-semibold">{o.reference}</td>
                <td className="p-3">{o.customerName}<br /><span className="opacity-50 text-xs">{o.customerEmail}</span></td>
                <td className="p-3">{o.restaurantName}</td>
                <td className="p-3">{formatCurrency(o.total)}</td>
                <td className="p-3 opacity-60">{formatDateTime(o.createdAt)}</td>
                <td className="p-3">
                  <select value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value as OrderStatus)} className="border border-stone-200 rounded-lg px-2 py-1 text-xs">
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import { useStore } from '@/demos/wholesale/hooks/useStore';
import { Badge } from '@/shared/ui';
import { formatCurrency, formatDate } from '@/shared/utils/format';
import type { OrderStatus } from '@/demos/wholesale/types';

const STATUS_OPTIONS: OrderStatus[] = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];
const STATUS_BADGE: Record<OrderStatus, 'success' | 'warning' | 'danger' | 'info'> = {
  pending: 'warning', confirmed: 'info', processing: 'info', shipped: 'success', delivered: 'success', cancelled: 'danger',
};

export function OrdersAdminPage() {
  const { orders, updateOrderStatus } = useStore();

  return (
    <div>
      <h2 className="text-lg font-bold text-slate-900 mb-6">Bulk Orders ({orders.length})</h2>
      <div className="space-y-3">
        {orders.map((o) => (
          <div key={o.id} className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
              <div>
                <p className="font-semibold text-slate-900">{o.orderNumber} — {o.companyName}</p>
                <p className="text-xs text-slate-400">PO: {o.poNumber} · {formatDate(o.createdAt)}</p>
              </div>
              <div className="flex items-center gap-2">
                <select value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value as OrderStatus)} className="text-xs rounded border border-slate-200 px-2 py-1">
                  {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <Badge variant={STATUS_BADGE[o.status]}>{o.status}</Badge>
              </div>
            </div>
            <div className="text-sm text-slate-600 space-y-1">
              {o.items.map((i) => (
                <div key={i.productId} className="flex justify-between"><span>{i.name} × {i.quantity}</span><span>{formatCurrency(i.unitPrice * i.quantity)}</span></div>
              ))}
            </div>
            <div className="flex justify-between font-semibold text-slate-900 mt-2 pt-2 border-t border-slate-100"><span>Subtotal</span><span>{formatCurrency(o.subtotal)}</span></div>
          </div>
        ))}
        {orders.length === 0 && <p className="text-center py-10 text-slate-400 text-sm">No orders yet.</p>}
      </div>
    </div>
  );
}

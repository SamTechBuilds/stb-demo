import { Link } from 'react-router-dom';
import { useStore } from '@/demos/retail/hooks/useStore';
import { formatCurrency, formatDate } from '@/shared/utils/format';
import { serif } from '@/demos/retail/layouts/StorefrontLayout';

const STATUS_LABEL: Record<string, string> = { placed: 'Placed', processing: 'Processing', shipped: 'Shipped', delivered: 'Delivered', cancelled: 'Cancelled' };

export function AccountPage() {
  const { orders } = useStore();
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl mb-2" style={serif}>Order History</h1>
      <p className="text-sm opacity-60 mb-8">Demo account — no sign-in required. Orders placed in this browser appear below.</p>
      {orders.length === 0 ? (
        <p className="opacity-60">No orders yet. <Link to="/retail/shop" className="underline">Start shopping</Link>.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o.id} className="border border-stone-200 rounded p-5">
              <div className="flex justify-between mb-2"><p className="font-mono text-sm font-semibold">{o.orderNumber}</p><p className="text-sm opacity-60">{formatDate(o.createdAt)}</p></div>
              <p className="text-xs opacity-50 mb-3">{o.customerName} · {o.customerEmail}</p>
              {o.items.map((i, n) => <p key={n} className="text-sm">{i.name} ({i.color}, {i.size}) × {i.quantity}</p>)}
              <div className="flex justify-between mt-3 pt-3 border-t border-stone-100"><span className="text-xs uppercase tracking-wide opacity-60">{STATUS_LABEL[o.status]}</span><span className="font-medium">{formatCurrency(o.total)}</span></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

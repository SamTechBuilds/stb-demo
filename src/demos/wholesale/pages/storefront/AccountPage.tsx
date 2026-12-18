import { Link } from 'react-router-dom';
import { Building2, CreditCard, Package } from 'lucide-react';
import { useStore } from '@/demos/wholesale/hooks/useStore';
import { formatCurrency, formatDate } from '@/shared/utils/format';
import { Badge } from '@/shared/ui';
import { mono } from '@/demos/wholesale/layouts/StorefrontLayout';

const STATUS_BADGE = { pending: 'warning', confirmed: 'info', processing: 'info', shipped: 'success', delivered: 'success', cancelled: 'danger' } as const;

export function AccountPage() {
  const { accounts, orders } = useStore();
  const account = accounts[0];
  const accountOrders = orders.filter((o) => o.accountId === account?.id);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl font-bold text-slate-900 mb-1">Account Overview</h1>
      <p className="text-sm text-slate-500 mb-6">Demo account simulation — signed in as {account?.companyName}.</p>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <div className="border border-slate-200 rounded p-4 bg-white">
          <Building2 className="w-5 h-5 text-blue-600 mb-2" />
          <p className="text-xs text-slate-400">Account Tier</p>
          <p className="font-semibold text-slate-900 capitalize">{account?.accountTier}</p>
        </div>
        <div className="border border-slate-200 rounded p-4 bg-white">
          <CreditCard className="w-5 h-5 text-blue-600 mb-2" />
          <p className="text-xs text-slate-400">Credit Limit</p>
          <p className="font-semibold text-slate-900">{account ? formatCurrency(account.creditLimit) : '—'}</p>
        </div>
        <div className="border border-slate-200 rounded p-4 bg-white">
          <Package className="w-5 h-5 text-blue-600 mb-2" />
          <p className="text-xs text-slate-400">Orders Placed</p>
          <p className="font-semibold text-slate-900">{accountOrders.length}</p>
        </div>
      </div>

      <h2 className="font-semibold text-slate-900 mb-3">Order History</h2>
      <div className="border border-slate-200 rounded overflow-hidden bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500 text-xs uppercase"><tr><th className="text-left px-4 py-3">Order #</th><th className="text-left px-4 py-3 hidden sm:table-cell">PO Number</th><th className="text-right px-4 py-3">Total</th><th className="text-left px-4 py-3">Status</th><th className="text-right px-4 py-3 hidden sm:table-cell">Date</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {accountOrders.map((o) => (
              <tr key={o.id}>
                <td className="px-4 py-3 font-medium" style={mono}>{o.orderNumber}</td>
                <td className="px-4 py-3 hidden sm:table-cell text-slate-500">{o.poNumber}</td>
                <td className="px-4 py-3 text-right font-semibold">{formatCurrency(o.subtotal)}</td>
                <td className="px-4 py-3"><Badge variant={STATUS_BADGE[o.status]}>{o.status}</Badge></td>
                <td className="px-4 py-3 text-right hidden sm:table-cell text-slate-400">{formatDate(o.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {accountOrders.length === 0 && <p className="text-center py-10 text-slate-400 text-sm">No orders yet. <Link to="/wholesale/catalogue" className="text-blue-600">Browse the catalogue</Link>.</p>}
      </div>
    </div>
  );
}

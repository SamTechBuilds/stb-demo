import { useStore } from '@/demos/wholesale/hooks/useStore';
import { Badge } from '@/shared/ui';
import { formatCurrency, formatDate } from '@/shared/utils/format';

export function AccountsAdminPage() {
  const { accounts, orders } = useStore();

  return (
    <div>
      <h2 className="text-lg font-bold text-slate-900 mb-6">Accounts ({accounts.length})</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {accounts.map((a) => {
          const accOrders = orders.filter((o) => o.accountId === a.id);
          return (
            <div key={a.id} className="bg-white rounded-xl border border-slate-200 p-5">
              <div className="flex items-center justify-between mb-1">
                <p className="font-semibold text-slate-900">{a.companyName}</p>
                <Badge variant={a.accountTier === 'enterprise' ? 'success' : a.accountTier === 'preferred' ? 'info' : 'default'}>{a.accountTier}</Badge>
              </div>
              <p className="text-xs text-slate-400">{a.contactPerson} · {a.city}</p>
              <p className="text-xs text-slate-400">{a.email}</p>
              <div className="flex justify-between text-sm mt-3 pt-3 border-t border-slate-100">
                <span className="text-slate-500">Credit Limit</span><span className="font-medium">{formatCurrency(a.creditLimit)}</span>
              </div>
              <div className="flex justify-between text-sm mt-1"><span className="text-slate-500">Orders</span><span className="font-medium">{accOrders.length}</span></div>
              <p className="text-xs text-slate-400 mt-2">Customer since {formatDate(a.createdAt)}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

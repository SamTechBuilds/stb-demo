import { useState } from 'react';
import { Search } from 'lucide-react';
import { useStore } from '@/demos/retail/hooks/useStore';
import { Badge } from '@/shared/ui';
import { formatCurrency } from '@/shared/utils/format';
import type { RsProduct } from '@/demos/retail/types';

const STATUS_BADGE = { 'in-stock': 'success', 'low-stock': 'warning', 'sold-out': 'danger' } as const;

export function ProductsAdminPage() {
  const { products, updateProduct } = useStore();
  const [search, setSearch] = useState('');
  const filtered = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="text-lg font-bold text-stone-900">Products ({products.length})</h2>
        <div className="relative"><Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input aria-label="Search products" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="pl-8 pr-3 py-2 rounded-lg border border-stone-300 text-sm w-56" />
        </div>
      </div>
      <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 text-stone-500"><tr><th className="text-left px-4 py-3">Product</th><th className="text-right px-4 py-3">Price</th><th className="text-left px-4 py-3">Status</th></tr></thead>
          <tbody className="divide-y divide-stone-100">
            {filtered.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3"><p className="font-medium text-stone-900">{p.name}</p><p className="text-xs text-stone-400">{p.brand}</p></td>
                <td className="px-4 py-3 text-right font-medium">{formatCurrency(p.price)}</td>
                <td className="px-4 py-3">
                  <select value={p.status} onChange={(e) => updateProduct(p.id, { status: e.target.value as RsProduct['status'] })} className="text-xs rounded-full border-none bg-transparent">
                    <option value="in-stock">In Stock</option><option value="low-stock">Low Stock</option><option value="sold-out">Sold Out</option>
                  </select>
                  <Badge variant={STATUS_BADGE[p.status]} className="ml-1">{p.status.replace('-', ' ')}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

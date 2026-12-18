import { useState } from 'react';
import { Search, Pencil, Trash2 } from 'lucide-react';
import { useStore } from '@/demos/wholesale/hooks/useStore';
import { Badge, Modal, Button } from '@/shared/ui';
import { formatCurrency } from '@/shared/utils/format';
import type { WsProduct } from '@/demos/wholesale/types';

const STATUS_BADGE = { 'in-stock': 'success', 'low-stock': 'warning', 'backorder': 'danger' } as const;

export function ProductsAdminPage() {
  const { products, updateProduct, deleteProduct } = useStore();
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<WsProduct | null>(null);

  const filtered = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="text-lg font-bold text-slate-900">Catalogue ({products.length})</h2>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input aria-label="Search products" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search SKU or name..." className="pl-8 pr-3 py-2 rounded-lg border border-slate-300 text-sm w-64 focus:outline-none" />
        </div>
      </div>
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500"><tr>
            <th className="text-left px-4 py-3 font-medium">Product</th>
            <th className="text-right px-4 py-3 font-medium">Price</th>
            <th className="text-right px-4 py-3 font-medium hidden sm:table-cell">Stock</th>
            <th className="text-left px-4 py-3 font-medium">Status</th>
            <th className="text-right px-4 py-3 font-medium">Actions</th>
          </tr></thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50/50">
                <td className="px-4 py-3"><p className="font-medium text-slate-900 line-clamp-1">{p.name}</p><p className="text-xs text-slate-400">{p.sku}</p></td>
                <td className="px-4 py-3 text-right font-medium">{formatCurrency(p.unitPrice)}</td>
                <td className="px-4 py-3 text-right hidden sm:table-cell">{p.stock}</td>
                <td className="px-4 py-3">
                  <select value={p.status} onChange={(e) => updateProduct(p.id, { status: e.target.value as WsProduct['status'] })} className="text-xs rounded-full border-none bg-transparent focus:outline-none">
                    <option value="in-stock">In Stock</option><option value="low-stock">Low Stock</option><option value="backorder">Backorder</option>
                  </select>
                  <Badge variant={STATUS_BADGE[p.status]} className="ml-1">{p.status.replace('-', ' ')}</Badge>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex gap-1">
                    <button onClick={() => setEditing(p)} className="p-1.5 rounded text-slate-400 hover:text-blue-600 hover:bg-blue-50"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => deleteProduct(p.id)} className="p-1.5 rounded text-slate-400 hover:text-red-600 hover:bg-red-50"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit Product">
        {editing && (
          <div className="space-y-4">
            <div><label className="text-sm font-medium text-slate-700 block mb-1">Unit Price</label>
              <input type="number" defaultValue={editing.unitPrice} onBlur={(e) => updateProduct(editing.id, { unitPrice: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <div><label className="text-sm font-medium text-slate-700 block mb-1">Stock</label>
              <input type="number" defaultValue={editing.stock} onBlur={(e) => updateProduct(editing.id, { stock: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <Button onClick={() => setEditing(null)} className="w-full">Done</Button>
          </div>
        )}
      </Modal>
    </div>
  );
}

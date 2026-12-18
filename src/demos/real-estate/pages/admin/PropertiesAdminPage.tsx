import { useStore } from '@/demos/real-estate/hooks/useStore';
import { Badge } from '@/shared/ui';
import { formatCurrency } from '@/shared/utils/format';

const STATUS_VARIANT: Record<string, 'success' | 'warning' | 'danger' | 'info'> = { 'for-sale': 'success', 'for-rent': 'info', sold: 'danger', pending: 'warning' };

export function PropertiesAdminPage() {
  const { properties } = useStore();
  return (
    <div>
      <h2 className="text-lg font-bold text-stone-900 mb-6">Properties ({properties.length})</h2>
      <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 text-stone-500"><tr><th className="text-left px-4 py-3">Property</th><th className="text-left px-4 py-3">City</th><th className="text-right px-4 py-3">Price</th><th className="text-left px-4 py-3">Status</th></tr></thead>
          <tbody className="divide-y divide-stone-100">
            {properties.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3"><p className="font-medium text-stone-900">{p.title}</p><p className="text-xs text-stone-400">{p.type} · {p.beds} bd / {p.baths} ba</p></td>
                <td className="px-4 py-3 text-stone-500">{p.city}</td>
                <td className="px-4 py-3 text-right font-medium">{formatCurrency(p.price)}</td>
                <td className="px-4 py-3"><Badge variant={STATUS_VARIANT[p.status]}>{p.status.replace('-', ' ')}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

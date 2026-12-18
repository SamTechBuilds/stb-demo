import { useStore } from '@/demos/lab/hooks/useStore';
import { Badge } from '@/shared/ui';

export function TestsAdminPage() {
  const { tests, bookings } = useStore();
  return (
    <div>
      <h2 className="text-lg font-bold text-stone-900 mb-6">Test Catalog ({tests.length})</h2>
      <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 text-stone-500"><tr><th className="text-left px-4 py-3">Test</th><th className="text-left px-4 py-3">Category</th><th className="text-right px-4 py-3">Price</th><th className="text-right px-4 py-3">Bookings</th></tr></thead>
          <tbody className="divide-y divide-stone-100">
            {tests.map((t) => (
              <tr key={t.id}>
                <td className="px-4 py-3"><p className="font-medium text-stone-900">{t.name}</p><p className="text-xs text-stone-400">{t.turnaround}</p></td>
                <td className="px-4 py-3"><Badge variant="info">{t.category}</Badge></td>
                <td className="px-4 py-3 text-right font-medium">${t.price}</td>
                <td className="px-4 py-3 text-right">{bookings.filter((b) => b.testId === t.id).length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

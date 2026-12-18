import { useStore } from '@/demos/construction/hooks/useStore';
import { Badge } from '@/shared/ui';
import { formatCurrency } from '@/shared/utils/format';

const STATUS_VARIANT: Record<string, 'success' | 'warning' | 'info'> = { completed: 'success', 'in-progress': 'info', planning: 'warning' };

export function ProjectsAdminPage() {
  const { projects } = useStore();
  return (
    <div>
      <h2 className="text-lg font-bold text-stone-900 mb-6">Projects ({projects.length})</h2>
      <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 text-stone-500"><tr><th className="text-left px-4 py-3">Project</th><th className="text-left px-4 py-3">Sector</th><th className="text-right px-4 py-3">Value</th><th className="text-left px-4 py-3">Status</th></tr></thead>
          <tbody className="divide-y divide-stone-100">
            {projects.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3"><p className="font-medium text-stone-900">{p.name}</p><p className="text-xs text-stone-400">{p.location}</p></td>
                <td className="px-4 py-3"><Badge variant="info">{p.sector}</Badge></td>
                <td className="px-4 py-3 text-right font-medium">{formatCurrency(p.value)}</td>
                <td className="px-4 py-3"><Badge variant={STATUS_VARIANT[p.status]}>{p.status.replace('-', ' ')}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

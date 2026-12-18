import { useStore } from '@/demos/operations/hooks/useStore';
import { formatDateTime } from '@/shared/utils/format';
import type { Incident } from '@/demos/operations/types';

const STATUSES: Incident['status'][] = ['investigating', 'identified', 'monitoring', 'resolved'];

export function IncidentsAdminPage() {
  const { incidents, updateIncidentStatus } = useStore();
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Incidents ({incidents.length})</h1>
      <div className="space-y-4">
        {incidents.map((i) => (
          <div key={i.id} className="bg-white rounded-2xl border border-stone-200 p-5">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="font-semibold">{i.title}</p>
                <p className="text-xs opacity-50 uppercase">{i.severity} · {i.affectedSystems.join(', ')}</p>
              </div>
              <select value={i.status} onChange={(e) => updateIncidentStatus(i.id, e.target.value as Incident['status'])} className="border border-stone-200 rounded-lg px-2 py-1 text-xs">
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <p className="text-xs opacity-50">Started {formatDateTime(i.startedAt)} · {i.updates.length} updates logged</p>
          </div>
        ))}
        {incidents.length === 0 && <p className="text-sm opacity-60">No incidents.</p>}
      </div>
    </div>
  );
}

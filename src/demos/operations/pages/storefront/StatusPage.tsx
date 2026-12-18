import { useStore } from '@/demos/operations/hooks/useStore';
import { ST, functional } from '@/demos/operations/layouts/StorefrontLayout';
import { Badge } from '@/shared/ui/Badge';
import { formatDateTime } from '@/shared/utils/format';

const SEV_VARIANT = { sev1: 'danger', sev2: 'warning', sev3: 'info' } as const;
const STATUS_VARIANT = { investigating: 'danger', identified: 'warning', monitoring: 'info', resolved: 'success' } as const;

export function StatusPage() {
  const { incidents } = useStore();
  const hasOngoing = incidents.some((i) => i.status !== 'resolved');

  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 py-14">
      <h1 className="text-3xl font-bold mb-2" style={functional}>System Status</h1>
      <div className="flex items-center gap-2 mb-10">
        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: hasOngoing ? '#f59e0b' : '#22c55e' }} />
        <p style={{ color: ST.muted }}>{hasOngoing ? 'Some systems are experiencing issues' : 'All systems operational'}</p>
      </div>

      <div className="space-y-6">
        {incidents.map((i) => (
          <div key={i.id} className="p-6 rounded-2xl border bg-white" style={{ borderColor: ST.line }}>
            <div className="flex items-start justify-between mb-3">
              <p className="font-bold">{i.title}</p>
              <div className="flex gap-2">
                <Badge variant={SEV_VARIANT[i.severity]}>{i.severity.toUpperCase()}</Badge>
                <Badge variant={STATUS_VARIANT[i.status]}>{i.status}</Badge>
              </div>
            </div>
            <p className="text-sm mb-4" style={{ color: ST.muted }}>Affected: {i.affectedSystems.join(', ')}</p>
            <div className="space-y-3 border-t pt-4" style={{ borderColor: ST.line }}>
              {i.updates.map((u, idx) => (
                <div key={idx} className="text-sm">
                  <p className="opacity-50 text-xs">{formatDateTime(u.time)}</p>
                  <p>{u.note}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
        {incidents.length === 0 && <p style={{ color: ST.muted }}>No incidents reported.</p>}
      </div>
    </div>
  );
}

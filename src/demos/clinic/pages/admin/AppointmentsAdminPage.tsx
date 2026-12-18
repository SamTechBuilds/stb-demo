import { useStore } from '@/demos/clinic/hooks/useStore';
import { Badge } from '@/shared/ui';
import { formatDate } from '@/shared/utils/format';
import type { AppointmentStatus } from '@/demos/clinic/types';

const STATUS_OPTIONS: AppointmentStatus[] = ['requested', 'confirmed', 'completed', 'cancelled'];

export function AppointmentsAdminPage() {
  const { appointments, updateAppointmentStatus } = useStore();
  return (
    <div>
      <h2 className="text-lg font-bold text-stone-900 mb-6">Appointments ({appointments.length})</h2>
      <div className="space-y-3">
        {appointments.map((a) => (
          <div key={a.id} className="bg-white rounded-xl border border-stone-200 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
              <div><p className="font-semibold">{a.patientName} ({a.patientAge})</p><p className="text-xs text-stone-400">{a.patientEmail} · {a.patientPhone}</p></div>
              <div className="flex items-center gap-2">
                <select value={a.status} onChange={(e) => updateAppointmentStatus(a.id, e.target.value as AppointmentStatus)} className="text-xs rounded border border-stone-200 px-2 py-1">
                  {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <Badge variant={a.status === 'confirmed' ? 'success' : a.status === 'cancelled' ? 'danger' : a.status === 'completed' ? 'info' : 'warning'}>{a.status}</Badge>
              </div>
            </div>
            <p className="text-sm text-stone-600">{a.doctorName} ({a.departmentName}) — {formatDate(a.preferredDate)} at {a.preferredTime}</p>
            <p className="text-sm text-stone-500 italic mt-1">"{a.reason}"</p>
            <p className="text-xs font-mono text-stone-400 mt-2">{a.reference}</p>
          </div>
        ))}
        {appointments.length === 0 && <p className="text-center py-10 text-stone-400 text-sm">No appointments yet.</p>}
      </div>
    </div>
  );
}

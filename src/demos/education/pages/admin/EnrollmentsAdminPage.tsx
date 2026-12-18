import { useStore } from '@/demos/education/hooks/useStore';
import { Badge } from '@/shared/ui';
import { formatDate } from '@/shared/utils/format';
import type { EnrollmentStatus } from '@/demos/education/types';

const STATUS_OPTIONS: EnrollmentStatus[] = ['active', 'completed', 'withdrawn'];

export function EnrollmentsAdminPage() {
  const { enrollments, updateEnrollmentStatus } = useStore();
  return (
    <div>
      <h2 className="text-lg font-bold text-stone-900 mb-6">Enrollments ({enrollments.length})</h2>
      <div className="space-y-3">
        {enrollments.map((e) => (
          <div key={e.id} className="bg-white rounded-xl border border-stone-200 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
              <div><p className="font-semibold">{e.studentName}</p><p className="text-xs text-stone-400">{e.studentEmail}</p></div>
              <div className="flex items-center gap-2">
                <select value={e.status} onChange={(ev) => updateEnrollmentStatus(e.id, ev.target.value as EnrollmentStatus)} className="text-xs rounded border border-stone-200 px-2 py-1">
                  {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <Badge variant={e.status === 'completed' ? 'success' : e.status === 'withdrawn' ? 'danger' : 'info'}>{e.status}</Badge>
              </div>
            </div>
            <p className="text-sm text-stone-600">{e.courseTitle} — {e.progress}% complete</p>
            <p className="text-xs text-stone-400 mt-1">Enrolled {formatDate(e.enrolledAt)}</p>
          </div>
        ))}
        {enrollments.length === 0 && <p className="text-center py-10 text-stone-400 text-sm">No enrollments yet.</p>}
      </div>
    </div>
  );
}

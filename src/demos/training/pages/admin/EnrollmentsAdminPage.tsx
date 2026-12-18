import { useStore } from '@/demos/training/hooks/useStore';
import { Badge } from '@/shared/ui';
import { formatDate } from '@/shared/utils/format';

export function EnrollmentsAdminPage() {
  const { enrollments } = useStore();
  return (
    <div>
      <h2 className="text-lg font-bold text-stone-900 mb-6">Enrollments ({enrollments.length})</h2>
      <div className="space-y-3">
        {enrollments.map((e) => (
          <div key={e.id} className="bg-white rounded-xl border border-stone-200 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
              <div><p className="font-semibold">{e.studentName}</p><p className="text-xs text-stone-400">{e.studentEmail}</p></div>
              <Badge variant={e.status === 'completed' ? 'success' : 'info'}>{e.status}</Badge>
            </div>
            <p className="text-sm text-stone-600">{e.classTitle} — {e.progress}% complete</p>
            <p className="text-xs text-stone-400 mt-1">Enrolled {formatDate(e.enrolledAt)} · Ref {e.reference}</p>
          </div>
        ))}
        {enrollments.length === 0 && <p className="text-center py-10 text-stone-400 text-sm">No enrollments yet.</p>}
      </div>
    </div>
  );
}

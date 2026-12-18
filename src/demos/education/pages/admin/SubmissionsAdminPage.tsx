import { useState } from 'react';
import { useStore } from '@/demos/education/hooks/useStore';
import { Badge } from '@/shared/ui';
import { formatDate } from '@/shared/utils/format';

export function SubmissionsAdminPage() {
  const { submissions, gradeSubmission } = useStore();
  const [gradeInputs, setGradeInputs] = useState<Record<string, string>>({});

  return (
    <div>
      <h2 className="text-lg font-bold text-stone-900 mb-6">Submissions ({submissions.length})</h2>
      <div className="space-y-3">
        {submissions.map((s) => (
          <div key={s.id} className="bg-white rounded-xl border border-stone-200 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
              <div><p className="font-semibold">{s.studentName} — {s.assignmentTitle}</p><p className="text-xs text-stone-400">{s.courseTitle} · {formatDate(s.submittedAt)}</p></div>
              <Badge variant={s.status === 'graded' ? 'success' : 'info'}>{s.status === 'graded' ? `Graded: ${s.grade}` : s.status}</Badge>
            </div>
            <p className="text-sm text-stone-600 italic mb-3">"{s.notes}"</p>
            {s.status !== 'graded' && (
              <div className="flex gap-2">
                <input value={gradeInputs[s.id] ?? ''} onChange={(e) => setGradeInputs((p) => ({ ...p, [s.id]: e.target.value }))} placeholder="Grade (e.g. A-)" className="text-xs border border-stone-200 rounded px-2 py-1.5 w-32" />
                <button onClick={() => gradeInputs[s.id] && gradeSubmission(s.id, gradeInputs[s.id])} className="text-xs font-semibold px-3 py-1.5 rounded bg-indigo-700 text-white">Submit Grade</button>
              </div>
            )}
          </div>
        ))}
        {submissions.length === 0 && <p className="text-center py-10 text-stone-400 text-sm">No submissions yet.</p>}
      </div>
    </div>
  );
}

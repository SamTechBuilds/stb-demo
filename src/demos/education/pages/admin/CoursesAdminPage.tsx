import { useStore } from '@/demos/education/hooks/useStore';
import { Badge } from '@/shared/ui';

export function CoursesAdminPage() {
  const { courses, enrollments } = useStore();
  return (
    <div>
      <h2 className="text-lg font-bold text-stone-900 mb-6">Courses ({courses.length})</h2>
      <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 text-stone-500"><tr><th className="text-left px-4 py-3">Course</th><th className="text-left px-4 py-3">Subject</th><th className="text-left px-4 py-3">Instructor</th><th className="text-right px-4 py-3">Enrolled</th></tr></thead>
          <tbody className="divide-y divide-stone-100">
            {courses.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3"><p className="font-medium text-stone-900">{c.title}</p><p className="text-xs text-stone-400">{c.level} · {c.duration}</p></td>
                <td className="px-4 py-3"><Badge variant="info">{c.subject}</Badge></td>
                <td className="px-4 py-3 text-stone-500">{c.instructor}</td>
                <td className="px-4 py-3 text-right font-medium">{enrollments.filter((e) => e.courseId === c.id).length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

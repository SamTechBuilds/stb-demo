import { useStore } from '@/demos/training/hooks/useStore';
import { INSTRUCTORS } from '@/demos/training/data';
import { Badge } from '@/shared/ui';
import { formatCurrency } from '@/shared/utils/format';

export function ClassesAdminPage() {
  const { classes, enrollments } = useStore();
  return (
    <div>
      <h2 className="text-lg font-bold text-stone-900 mb-6">Classes ({classes.length})</h2>
      <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 text-stone-500"><tr><th className="text-left px-4 py-3">Class</th><th className="text-left px-4 py-3">Instructor</th><th className="text-right px-4 py-3">Price</th><th className="text-right px-4 py-3">Enrolled</th></tr></thead>
          <tbody className="divide-y divide-stone-100">
            {classes.map((c) => {
              const instructor = INSTRUCTORS.find((i) => i.id === c.instructorId);
              return (
                <tr key={c.id}>
                  <td className="px-4 py-3"><p className="font-medium text-stone-900">{c.title}</p><Badge variant="info">{c.category}</Badge></td>
                  <td className="px-4 py-3 text-stone-500">{instructor?.name}</td>
                  <td className="px-4 py-3 text-right font-medium">{formatCurrency(c.price)}</td>
                  <td className="px-4 py-3 text-right">{enrollments.filter((e) => e.classId === c.id).length}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

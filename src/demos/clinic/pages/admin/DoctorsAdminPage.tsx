import { useStore } from '@/demos/clinic/hooks/useStore';
import { DEPARTMENTS } from '@/demos/clinic/data';
import { Badge } from '@/shared/ui';

export function DoctorsAdminPage() {
  const { doctors, appointments } = useStore();
  return (
    <div>
      <h2 className="text-lg font-bold text-stone-900 mb-6">Doctors ({doctors.length})</h2>
      <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 text-stone-500"><tr><th className="text-left px-4 py-3">Doctor</th><th className="text-left px-4 py-3">Department</th><th className="text-left px-4 py-3">Available</th><th className="text-right px-4 py-3">Requests</th></tr></thead>
          <tbody className="divide-y divide-stone-100">
            {doctors.map((d) => {
              const dept = DEPARTMENTS.find((x) => x.id === d.departmentId);
              const count = appointments.filter((a) => a.doctorId === d.id).length;
              return (
                <tr key={d.id}>
                  <td className="px-4 py-3"><p className="font-medium text-stone-900">{d.name}</p><p className="text-xs text-stone-400">{d.specialty}</p></td>
                  <td className="px-4 py-3"><Badge variant="info">{dept?.name ?? d.departmentId}</Badge></td>
                  <td className="px-4 py-3 text-stone-500">{d.availableDays.join(', ')}</td>
                  <td className="px-4 py-3 text-right font-medium">{count}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

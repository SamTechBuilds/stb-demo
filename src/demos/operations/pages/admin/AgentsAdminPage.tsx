import { useStore } from '@/demos/operations/hooks/useStore';

export function AgentsAdminPage() {
  const { agents } = useStore();
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Agents ({agents.length})</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {agents.map((a) => (
          <div key={a.id} className="bg-white rounded-2xl border border-stone-200 p-5">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold mb-3" style={{ backgroundColor: a.avatarColor }}>{a.name.split(' ').map((n) => n[0]).join('')}</div>
            <p className="font-semibold">{a.name}</p>
            <p className="text-xs opacity-60 mb-2">{a.team}</p>
            <p className="text-sm font-bold">{a.activeTickets} active tickets</p>
          </div>
        ))}
      </div>
    </div>
  );
}

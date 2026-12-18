import { useStore } from '@/demos/real-estate/hooks/useStore';
import { AGENTS } from '@/demos/real-estate/data';

export function AgentsAdminPage() {
  const { properties } = useStore();
  return (
    <div>
      <h2 className="text-lg font-bold text-stone-900 mb-6">Agents ({AGENTS.length})</h2>
      <div className="grid sm:grid-cols-3 gap-4">
        {AGENTS.map((a) => (
          <div key={a.id} className="bg-white rounded-xl border border-stone-200 p-5">
            <img src={a.image} alt={a.name} className="w-16 h-16 rounded-full object-cover mb-3" />
            <p className="font-semibold">{a.name}</p>
            <p className="text-xs text-stone-500 mb-2">{a.title}</p>
            <p className="text-xs text-stone-400">{a.email}</p>
            <p className="text-xs text-stone-400 mb-3">{a.phone}</p>
            <p className="text-sm font-medium">{properties.filter((p) => p.agentId === a.id).length} listings</p>
          </div>
        ))}
      </div>
    </div>
  );
}

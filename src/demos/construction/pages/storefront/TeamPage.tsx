import { TEAM } from '@/demos/construction/data';
import { BC, condensed } from '@/demos/construction/layouts/StorefrontLayout';

export function TeamPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <h1 className="text-3xl uppercase mb-10" style={condensed}>Leadership Team</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px" style={{ backgroundColor: BC.line }}>
        {TEAM.map((t) => (
          <div key={t.id} className="p-6" style={{ backgroundColor: BC.bg }}>
            <img src={t.image} alt={t.name} className="w-full aspect-square object-cover mb-4" />
            <p className="uppercase font-semibold" style={condensed}>{t.name}</p>
            <p className="text-sm opacity-60 mb-1">{t.title}</p>
            <p className="text-xs" style={{ color: BC.orange }}>{t.years} years experience</p>
          </div>
        ))}
      </div>
    </div>
  );
}

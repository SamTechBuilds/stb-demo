import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { ST, functional } from '@/demos/operations/layouts/StorefrontLayout';

const MODULES = [
  { name: 'Ticketing & Request Management', points: ['Multi-channel intake (portal, email, chat)', 'Category and priority-based SLAs', 'Automated assignment rules'] },
  { name: 'Incident Management', points: ['Severity-based escalation paths', 'Public status page integration', 'Post-incident review templates'] },
  { name: 'Asset & Agent Management', points: ['Team workload visibility', 'Skill-based routing', 'Capacity planning dashboards'] },
  { name: 'Reporting & Analytics', points: ['SLA compliance tracking', 'Ticket volume trend analysis', 'Team performance scorecards'] },
];

export function PlatformPage() {
  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
      <h1 className="text-4xl font-bold mb-4" style={functional}>The ServiceTrack Platform</h1>
      <p className="max-w-2xl mb-12" style={{ color: ST.muted }}>Everything your IT, facilities, or HR service desk needs to triage, resolve, and report on requests — without stitching together five tools.</p>
      <div className="grid sm:grid-cols-2 gap-8 mb-14">
        {MODULES.map((m) => (
          <div key={m.name} className="p-6 rounded-2xl border bg-white" style={{ borderColor: ST.line }}>
            <p className="font-bold mb-3">{m.name}</p>
            <ul className="space-y-2">
              {m.points.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm" style={{ color: ST.muted }}><Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: ST.cyan }} /> {p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Link to="/operations/submit-ticket" className="inline-block px-7 py-3.5 rounded-xl font-bold text-white" style={{ backgroundColor: ST.ink }}>Try it — Submit a Ticket</Link>
    </div>
  );
}

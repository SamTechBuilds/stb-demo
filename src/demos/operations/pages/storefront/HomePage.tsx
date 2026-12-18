import { Link } from 'react-router-dom';
import { ArrowRight, Ticket, Activity, Users, BarChart3, ShieldCheck, Zap } from 'lucide-react';
import { ST, functional } from '@/demos/operations/layouts/StorefrontLayout';

const BENTO = [
  { icon: Ticket, title: 'Unified ticketing', desc: 'Every request, incident and change in one queue with SLA tracking built in.', span: 'md:col-span-2 md:row-span-2', big: true },
  { icon: Activity, title: 'Live incident status', desc: 'Public status pages that update automatically as your team works the issue.', span: 'md:col-span-1' },
  { icon: Users, title: 'Smart assignment', desc: 'Route tickets to the right team by category, load and skill.', span: 'md:col-span-1' },
  { icon: BarChart3, title: 'SLA analytics', desc: 'See breach risk before it happens, broken down by team and priority.', span: 'md:col-span-2' },
  { icon: ShieldCheck, title: 'Access governance', desc: 'Approval workflows for access requests, auditable end to end.', span: 'md:col-span-1' },
  { icon: Zap, title: 'Automation rules', desc: 'Auto-assign, auto-escalate, and auto-close — configured, not coded.', span: 'md:col-span-1' },
];

export function HomePage() {
  return (
    <div>
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24 text-center">
        <p className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-6" style={{ backgroundColor: ST.cyanTint, color: ST.cyan }}>IT Service Management, simplified</p>
        <h1 className="text-4xl sm:text-5xl font-bold mb-6 max-w-3xl mx-auto" style={functional}>Run your service desk like clockwork.</h1>
        <p className="text-lg max-w-xl mx-auto mb-9" style={{ color: ST.muted }}>Ticketing, incident management and SLA tracking in one platform your whole organization can use.</p>
        <div className="flex items-center justify-center gap-4">
          <Link to="/operations/submit-ticket" className="px-7 py-3.5 rounded-xl font-bold text-white flex items-center gap-2" style={{ backgroundColor: ST.ink }}>Submit a Ticket <ArrowRight className="w-4 h-4" /></Link>
          <Link to="/operations/platform" className="px-7 py-3.5 rounded-xl font-bold border" style={{ borderColor: ST.line }}>Explore the Platform</Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-20">
        <div className="grid md:grid-cols-4 auto-rows-[160px] gap-4">
          {BENTO.map((b) => (
            <div key={b.title} className={`${b.span} rounded-2xl border bg-white p-6 flex flex-col justify-between`} style={{ borderColor: ST.line }}>
              <span className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: ST.cyanTint, color: ST.cyan }}><b.icon className="w-5 h-5" /></span>
              <div>
                <p className={`font-bold mb-1 ${b.big ? 'text-xl' : ''}`}>{b.title}</p>
                <p className="text-sm" style={{ color: ST.muted }}>{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

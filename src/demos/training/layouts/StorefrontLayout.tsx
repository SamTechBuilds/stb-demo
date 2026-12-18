import { useState } from 'react';
import { Outlet, Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export const SB = { bg: '#121110', card: '#1a1816', ink: '#f3efe6', muted: '#a89e8c', gold: '#c9a15a', line: '#2c2925' } as const;
export const serif = { fontFamily: "'Playfair Display', Georgia, serif" };

const NAV = [
  { to: '/training/classes', label: 'All Classes' },
  { to: '/training/my-classes', label: 'My Classes' },
  { to: '/training/contact', label: 'Contact' },
];

export function StorefrontLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: SB.bg, color: SB.ink }}>
      <header className="sticky top-0 z-40 border-b" style={{ borderColor: SB.line, backgroundColor: `${SB.bg}f2` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <Link to="/training" className="text-xl tracking-wide" style={serif}>SkillBridge</Link>
          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.15em]">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => (isActive ? '' : 'opacity-60 hover:opacity-100')} style={({ isActive }) => (isActive ? { color: SB.gold } : {})}>{n.label}</NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <Link to="/training/classes" className="hidden sm:block px-5 py-2 text-xs uppercase tracking-[0.15em] font-semibold" style={{ backgroundColor: SB.gold, color: '#1a1611' }}>Start Learning</Link>
            <button onClick={() => setOpen(true)} className="md:hidden"><Menu className="w-5 h-5" /></button>
          </div>
        </div>
        {open && (
          <div className="md:hidden fixed inset-0 z-50" style={{ backgroundColor: SB.bg }}>
            <div className="px-5 py-5 flex justify-between items-center border-b" style={{ borderColor: SB.line }}>
              <span className="text-xl" style={serif}>SkillBridge</span>
              <button onClick={() => setOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <nav className="p-5 space-y-5">
              {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block text-lg">{n.label}</Link>)}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1"><Outlet /></main>

      <footer className="border-t py-10 text-sm" style={{ borderColor: SB.line, color: SB.muted }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between gap-3">
          <p>SkillBridge — a Sam Tech Builds industry demo. Not a real learning platform.</p>
          <Link to="/training/admin" className="hover:underline">Instructor Portal →</Link>
        </div>
      </footer>
    </div>
  );
}

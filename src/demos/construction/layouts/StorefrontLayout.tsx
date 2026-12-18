import { useState } from 'react';
import { Outlet, Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export const BC = { bg: '#eceae5', ink: '#1c1b19', card: '#ffffff', orange: '#d85d2a', line: '#1c1b19' } as const;
export const condensed = { fontFamily: "'Sora', sans-serif", fontWeight: 700, letterSpacing: '-0.01em' };

const NAV = [
  { to: '/construction/projects', label: 'Projects' },
  { to: '/construction/team', label: 'Our Team' },
  { to: '/construction/contact', label: 'Request a Quote' },
];

export function StorefrontLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: BC.bg, color: BC.ink }}>
      <header className="sticky top-0 z-40" style={{ backgroundColor: BC.bg, borderBottom: `3px solid ${BC.line}` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <Link to="/construction" className="text-xl uppercase" style={condensed}>BuildCraft</Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-wide">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => (isActive ? '' : 'opacity-70 hover:opacity-100')} style={({ isActive }) => (isActive ? { color: BC.orange } : {})}>{n.label}</NavLink>
            ))}
          </nav>
          <button onClick={() => setOpen(true)} className="md:hidden"><Menu className="w-6 h-6" /></button>
        </div>
        {open && (
          <div className="md:hidden fixed inset-0 z-50" style={{ backgroundColor: BC.bg }}>
            <div className="px-5 py-5 flex justify-between items-center" style={{ borderBottom: `3px solid ${BC.line}` }}>
              <span className="text-xl uppercase" style={condensed}>BuildCraft</span>
              <button onClick={() => setOpen(false)}><X className="w-6 h-6" /></button>
            </div>
            <nav className="p-5 space-y-5">
              {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block text-lg font-semibold uppercase">{n.label}</Link>)}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1"><Outlet /></main>

      <footer className="py-10 text-sm" style={{ borderTop: `3px solid ${BC.line}` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between gap-3 opacity-70">
          <p>BuildCraft — a Sam Tech Builds industry demo. Not a real construction firm.</p>
          <Link to="/construction/admin" className="hover:underline font-semibold">Project Admin →</Link>
        </div>
      </footer>
    </div>
  );
}

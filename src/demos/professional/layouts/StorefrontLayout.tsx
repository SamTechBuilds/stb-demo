import { useState } from 'react';
import { Outlet, Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export const PC = { bg: '#ffffff', ink: '#0a0a0a', muted: '#6b6b6b', line: '#d9d9d9', accent: '#1c3fd6' } as const;
export const serif = { fontFamily: "'DM Serif Display', Georgia, serif" };
export const swiss = { fontFamily: "'Libre Franklin', sans-serif" };

const NAV = [
  { to: '/professional/services', label: 'Services' },
  { to: '/professional/case-studies', label: 'Case Studies' },
  { to: '/professional/experts', label: 'Experts' },
  { to: '/professional/contact', label: 'Contact' },
];

export function StorefrontLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: PC.bg, color: PC.ink, ...swiss }}>
      <header className="sticky top-0 z-40 bg-white border-b-2" style={{ borderColor: PC.ink }}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
          <Link to="/professional" className="text-xl font-bold tracking-tight">ProConnect</Link>
          <nav className="hidden md:flex items-center gap-9 text-sm font-semibold">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => `pb-1 border-b-2 ${isActive ? '' : 'border-transparent opacity-70 hover:opacity-100'}`} style={({ isActive }) => (isActive ? { borderColor: PC.ink } : {})}>{n.label}</NavLink>
            ))}
          </nav>
          <Link to="/professional/contact" className="hidden md:inline-block px-5 py-2.5 text-sm font-bold text-white" style={{ backgroundColor: PC.ink }}>Request Consultation</Link>
          <button onClick={() => setOpen(true)} className="md:hidden"><Menu className="w-5 h-5" /></button>
        </div>
        {open && (
          <div className="md:hidden fixed inset-0 z-50 bg-white">
            <div className="px-5 py-5 flex justify-between items-center border-b-2" style={{ borderColor: PC.ink }}>
              <span className="text-xl font-bold">ProConnect</span>
              <button onClick={() => setOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <nav className="p-5 space-y-5">
              {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block text-lg font-semibold">{n.label}</Link>)}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1"><Outlet /></main>

      <footer className="border-t-2 py-10 text-sm" style={{ borderColor: PC.ink }}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row justify-between gap-3" style={{ color: PC.muted }}>
          <p>ProConnect — a Sam Tech Builds industry demo. Not a real advisory firm.</p>
          <Link to="/professional/admin" className="hover:underline">Firm Admin →</Link>
        </div>
      </footer>
    </div>
  );
}

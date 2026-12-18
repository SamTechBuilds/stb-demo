import { useState } from 'react';
import { Outlet, Link, NavLink } from 'react-router-dom';
import { Menu, X, FlaskConical } from 'lucide-react';

export const LC = { bg: '#ffffff', ink: '#14171a', line: '#dfe2e6', blue: '#1557c0', blueTint: '#eef3fc', muted: '#f6f7f8' } as const;
export const swiss = { fontFamily: "'Manrope', sans-serif" };

const NAV = [
  { to: '/lab/tests', label: 'Tests' },
  { to: '/lab/locations', label: 'Locations' },
  { to: '/lab/results', label: 'My Results' },
  { to: '/lab/contact', label: 'Contact' },
];

export function StorefrontLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: LC.bg, color: LC.ink, ...swiss }}>
      <div className="text-center text-xs py-1.5 px-4 border-b" style={{ borderColor: LC.line, backgroundColor: LC.muted }}>
        Demonstration platform — all results shown are fictional sample data, clearly labeled, not real diagnostic information.
      </div>
      <header className="sticky top-0 z-40 border-b" style={{ borderColor: LC.line, backgroundColor: `${LC.bg}f7` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <Link to="/lab" className="flex items-center gap-2 text-lg font-bold tracking-tight">
            <FlaskConical className="w-5 h-5" style={{ color: LC.blue }} />
            LabConnect
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => `pb-1 border-b-2 ${isActive ? '' : 'border-transparent opacity-70 hover:opacity-100'}`} style={({ isActive }) => (isActive ? { borderColor: LC.blue, color: LC.blue } : {})}>{n.label}</NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/lab/tests" className="hidden sm:block px-4 py-2 text-sm font-semibold text-white" style={{ backgroundColor: LC.blue }}>Book a Test</Link>
            <button onClick={() => setOpen(true)} className="md:hidden"><Menu className="w-5 h-5" /></button>
          </div>
        </div>
        {open && (
          <div className="md:hidden fixed inset-0 z-50" style={{ backgroundColor: LC.bg }}>
            <div className="px-5 py-5 flex justify-between items-center border-b" style={{ borderColor: LC.line }}>
              <span className="text-lg font-bold">LabConnect</span>
              <button onClick={() => setOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <nav className="p-5 space-y-5">
              {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block text-lg font-medium">{n.label}</Link>)}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1"><Outlet /></main>

      <footer className="border-t py-10 text-sm" style={{ borderColor: LC.line }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between gap-3 opacity-70">
          <p>LabConnect — a Sam Tech Builds industry demo. Not a real diagnostics provider.</p>
          <Link to="/lab/admin" className="hover:underline">Lab Admin →</Link>
        </div>
      </footer>
    </div>
  );
}

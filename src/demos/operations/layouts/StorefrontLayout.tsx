import { useState } from 'react';
import { Outlet, Link, NavLink } from 'react-router-dom';
import { Menu, X, Activity } from 'lucide-react';

export const ST = { bg: '#f8fafc', ink: '#0f172a', card: '#ffffff', cyan: '#06b6d4', cyanTint: '#ecfeff', line: '#e2e8f0', muted: '#64748b' } as const;
export const functional = { fontFamily: "'Space Grotesk', sans-serif" };

const NAV = [
  { to: '/operations/platform', label: 'Platform' },
  { to: '/operations/submit-ticket', label: 'Submit a Ticket' },
  { to: '/operations/track', label: 'Track Ticket' },
  { to: '/operations/status', label: 'System Status' },
];

export function StorefrontLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: ST.bg, color: ST.ink }}>
      <header className="sticky top-0 z-40 border-b bg-white" style={{ borderColor: ST.line }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <Link to="/operations" className="flex items-center gap-2 text-lg font-bold" style={functional}>
            <span className="w-8 h-8 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: ST.ink }}><Activity className="w-4 h-4" /></span>
            ServiceTrack
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => (isActive ? '' : 'opacity-70 hover:opacity-100')} style={({ isActive }) => (isActive ? { color: ST.cyan, fontWeight: 700 } : {})}>{n.label}</NavLink>
            ))}
          </nav>
          <Link to="/operations/admin" className="hidden md:inline-block px-4 py-2 rounded-lg text-sm font-semibold text-white" style={{ backgroundColor: ST.ink }}>Agent Console</Link>
          <button onClick={() => setOpen(true)} className="md:hidden"><Menu className="w-5 h-5" /></button>
        </div>
        {open && (
          <div className="md:hidden fixed inset-0 z-50 bg-white">
            <div className="px-5 py-5 flex justify-between items-center border-b" style={{ borderColor: ST.line }}>
              <span className="text-lg font-bold" style={functional}>ServiceTrack</span>
              <button onClick={() => setOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <nav className="p-5 space-y-5">
              {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block text-lg font-semibold">{n.label}</Link>)}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1"><Outlet /></main>

      <footer className="border-t py-10 text-sm" style={{ borderColor: ST.line }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row justify-between gap-3" style={{ color: ST.muted }}>
          <p>ServiceTrack — a Sam Tech Builds industry demo. Not a real IT service management platform.</p>
          <Link to="/operations/admin" className="hover:underline">Agent Console →</Link>
        </div>
      </footer>
    </div>
  );
}

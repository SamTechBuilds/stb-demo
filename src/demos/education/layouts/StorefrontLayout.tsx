import { useState } from 'react';
import { Outlet, Link, NavLink } from 'react-router-dom';
import { Menu, X, GraduationCap } from 'lucide-react';

export const EM = { bg: '#fbf9f5', card: '#ffffff', ink: '#2a2420', indigo: '#4338ca', indigoTint: '#eeedfd', amber: '#d97706', amberTint: '#fef3e2', line: '#ece6da' } as const;
export const bento = { fontFamily: "'Sora', sans-serif" };

const NAV = [
  { to: '/education/courses', label: 'Courses' },
  { to: '/education/dashboard', label: 'My Learning' },
  { to: '/education/contact', label: 'Contact' },
];

export function StorefrontLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: EM.bg, color: EM.ink }}>
      <header className="sticky top-0 z-40 border-b" style={{ borderColor: EM.line, backgroundColor: `${EM.bg}f5` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <Link to="/education" className="flex items-center gap-2 text-xl font-bold" style={bento}>
            <span className="w-9 h-9 rounded-2xl flex items-center justify-center text-white" style={{ backgroundColor: EM.indigo }}><GraduationCap className="w-5 h-5" /></span>
            EduManage
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => isActive ? 'text-indigo-700' : 'opacity-70 hover:opacity-100'}>{n.label}</NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/education/courses" className="hidden sm:block px-4 py-2 rounded-2xl text-sm font-semibold text-white" style={{ backgroundColor: EM.indigo }}>Browse Courses</Link>
            <button onClick={() => setOpen(true)} className="md:hidden"><Menu className="w-5 h-5" /></button>
          </div>
        </div>
        {open && (
          <div className="md:hidden fixed inset-0 z-50" style={{ backgroundColor: EM.bg }}>
            <div className="px-5 py-5 flex justify-between items-center border-b" style={{ borderColor: EM.line }}>
              <span className="text-xl font-bold" style={bento}>EduManage</span>
              <button onClick={() => setOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <nav className="p-5 space-y-5">
              {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block text-lg font-medium">{n.label}</Link>)}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1"><Outlet /></main>

      <footer className="border-t py-10 text-sm" style={{ borderColor: EM.line }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between gap-3 opacity-70">
          <p>EduManage — a Sam Tech Builds industry demo. Not a real school or institution.</p>
          <Link to="/education/admin" className="hover:underline">Faculty Portal →</Link>
        </div>
      </footer>
    </div>
  );
}

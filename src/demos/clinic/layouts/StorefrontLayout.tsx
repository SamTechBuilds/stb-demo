import { useState } from 'react';
import { Outlet, Link, NavLink } from 'react-router-dom';
import { Menu, X, HeartPulse, Phone } from 'lucide-react';

export const CF = { bg: '#fbfaf7', card: '#ffffff', ink: '#1f2b29', teal: '#1d6f64', tealLight: '#e4f1ee', sand: '#f0e9dd', line: '#e6e1d6' } as const;
export const humane = { fontFamily: "'Libre Franklin', sans-serif" };

const NAV = [
  { to: '/clinic/departments', label: 'Departments' },
  { to: '/clinic/doctors', label: 'Find a Doctor' },
  { to: '/clinic/appointments', label: 'My Appointments' },
  { to: '/clinic/contact', label: 'Contact' },
];

export function StorefrontLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: CF.bg, color: CF.ink, ...humane }}>
      <div className="text-center text-xs py-1.5 px-4" style={{ backgroundColor: CF.teal, color: '#fff' }}>
        Demo only — ClinicFlow uses fictional patient data and does not provide real medical advice.
      </div>
      <header className="sticky top-0 z-40 border-b" style={{ borderColor: CF.line, backgroundColor: `${CF.bg}f5` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <Link to="/clinic" className="flex items-center gap-2 text-xl font-bold">
            <span className="w-9 h-9 rounded-full flex items-center justify-center text-white" style={{ backgroundColor: CF.teal }}><HeartPulse className="w-5 h-5" /></span>
            ClinicFlow
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => isActive ? 'text-[#1d6f64]' : 'opacity-70 hover:opacity-100'}>{n.label}</NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <a href="tel:+18005551234" className="hidden sm:flex items-center gap-2 text-sm font-medium" style={{ color: CF.teal }}><Phone className="w-4 h-4" /> (800) 555-1234</a>
            <Link to="/clinic/doctors" className="hidden sm:block px-4 py-2 rounded-full text-sm font-semibold text-white" style={{ backgroundColor: CF.teal }}>Book Visit</Link>
            <button onClick={() => setOpen(true)} className="md:hidden"><Menu className="w-5 h-5" /></button>
          </div>
        </div>
        {open && (
          <div className="md:hidden fixed inset-0 z-50" style={{ backgroundColor: CF.bg }}>
            <div className="px-5 py-5 flex justify-between items-center border-b" style={{ borderColor: CF.line }}>
              <span className="text-xl font-bold">ClinicFlow</span>
              <button onClick={() => setOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <nav className="p-5 space-y-5">
              {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block text-lg font-medium">{n.label}</Link>)}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1"><Outlet /></main>

      <footer className="border-t py-10 text-sm" style={{ borderColor: CF.line }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between gap-3 opacity-70">
          <p>ClinicFlow — a Sam Tech Builds industry demo. Not a real healthcare provider.</p>
          <Link to="/clinic/admin" className="hover:underline">Staff Portal →</Link>
        </div>
      </footer>
    </div>
  );
}

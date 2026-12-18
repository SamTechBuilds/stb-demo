import { useEffect, useState } from 'react';
import { Outlet, Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export const STY = { bg: '#f6f1e7', ink: '#132a3a', card: '#ffffff', gold: '#b08d57', line: '#e3dac8', navyTint: '#eef1ea' } as const;
export const fraunces = { fontFamily: "'Fraunces', Georgia, serif" };

const NAV = [
  { to: '/hospitality/hotels', label: 'Hotels' },
  { to: '/hospitality/booking', label: 'My Booking' },
  { to: '/hospitality/contact', label: 'Enquire' },
];

export function StorefrontLayout() {
  const location = useLocation();
  const isHome = location.pathname === '/hospitality';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!isHome) { setScrolled(true); return; }
    setScrolled(false);
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  const solid = scrolled || !isHome;

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: STY.bg, color: STY.ink }}>
      <header
        className="fixed top-0 left-0 right-0 z-40 transition-colors duration-300"
        style={{ backgroundColor: solid ? `${STY.bg}f0` : 'transparent', borderBottom: solid ? `1px solid ${STY.line}` : '1px solid transparent' }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
          <Link to="/hospitality" className="text-xl tracking-wide" style={{ ...fraunces, color: solid ? STY.ink : '#fff' }}>StayBook</Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium" style={{ color: solid ? STY.ink : '#fff' }}>
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className="opacity-80 hover:opacity-100">{n.label}</NavLink>
            ))}
          </nav>
          <button onClick={() => setOpen(true)} className="md:hidden" style={{ color: solid ? STY.ink : '#fff' }}><Menu className="w-5 h-5" /></button>
        </div>
        {open && (
          <div className="md:hidden fixed inset-0 z-50" style={{ backgroundColor: STY.bg }}>
            <div className="px-5 py-5 flex justify-between items-center border-b" style={{ borderColor: STY.line }}>
              <span style={fraunces} className="text-xl">StayBook</span>
              <button onClick={() => setOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <nav className="p-5 space-y-5">
              {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block text-lg">{n.label}</Link>)}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1"><Outlet /></main>

      <footer className="border-t py-10 text-sm" style={{ borderColor: STY.line }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row justify-between gap-3 opacity-70">
          <p>StayBook — a Sam Tech Builds industry demo. Not a real booking service.</p>
          <Link to="/hospitality/admin" className="hover:underline">Hotel Admin →</Link>
        </div>
      </footer>
    </div>
  );
}

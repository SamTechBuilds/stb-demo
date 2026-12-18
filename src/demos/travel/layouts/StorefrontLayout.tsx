import { useEffect, useState } from 'react';
import { Outlet, Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Compass } from 'lucide-react';

export const TM = { bg: '#f4ede0', ink: '#16241a', forest: '#1b3022', sand: '#e8dcc3', terracotta: '#c1601f', line: '#ddd0b5' } as const;
export const playfair = { fontFamily: "'Playfair Display', Georgia, serif" };

const NAV = [
  { to: '/travel/trips', label: 'Trips' },
  { to: '/travel/booking', label: 'My Booking' },
  { to: '/travel/contact', label: 'Talk to an Expert' },
];

export function StorefrontLayout() {
  const location = useLocation();
  const isHome = location.pathname === '/travel';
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
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: TM.bg, color: TM.ink }}>
      <header
        className="fixed top-0 left-0 right-0 z-40 transition-colors duration-300"
        style={{ backgroundColor: solid ? `${TM.bg}f2` : 'transparent', borderBottom: solid ? `1px solid ${TM.line}` : '1px solid transparent' }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
          <Link to="/travel" className="flex items-center gap-2 text-xl" style={{ ...playfair, color: solid ? TM.ink : '#fff' }}>
            <Compass className="w-5 h-5" /> TravelMate
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium" style={{ color: solid ? TM.ink : '#fff' }}>
            {NAV.map((n) => <NavLink key={n.to} to={n.to} className="opacity-80 hover:opacity-100">{n.label}</NavLink>)}
          </nav>
          <button onClick={() => setOpen(true)} className="md:hidden" style={{ color: solid ? TM.ink : '#fff' }}><Menu className="w-5 h-5" /></button>
        </div>
        {open && (
          <div className="md:hidden fixed inset-0 z-50" style={{ backgroundColor: TM.bg }}>
            <div className="px-5 py-5 flex justify-between items-center border-b" style={{ borderColor: TM.line }}>
              <span style={playfair} className="text-xl">TravelMate</span>
              <button onClick={() => setOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <nav className="p-5 space-y-5">
              {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block text-lg">{n.label}</Link>)}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1"><Outlet /></main>

      <footer className="border-t py-10 text-sm" style={{ borderColor: TM.line }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row justify-between gap-3 opacity-70">
          <p>TravelMate — a Sam Tech Builds industry demo. Not a real travel operator.</p>
          <Link to="/travel/admin" className="hover:underline">Trip Admin →</Link>
        </div>
      </footer>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Outlet, Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';
import { useStore } from '@/demos/real-estate/hooks/useStore';

export const PH = { ink: '#15130f', cream: '#efe9db', line: 'rgba(239,233,219,0.15)', bronze: '#a9865b' } as const;
export const dmSerif = { fontFamily: "'DM Serif Display', Georgia, serif" };

const NAV = [
  { to: '/real-estate/listings', label: 'Listings' },
  { to: '/real-estate/favorites', label: 'Favorites' },
  { to: '/real-estate/contact', label: 'Contact' },
];

export function StorefrontLayout() {
  const { favorites } = useStore();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/real-estate';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const transparent = isHome && !scrolled;

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: PH.ink, color: PH.cream }}>
      <header className="fixed top-0 left-0 right-0 z-40 transition-colors duration-300" style={{ backgroundColor: transparent ? 'transparent' : `${PH.ink}f0`, borderBottom: transparent ? 'none' : `1px solid ${PH.line}` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <Link to="/real-estate" className="text-xl tracking-wide" style={dmSerif}>PropertyHub</Link>
          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.2em]">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => (isActive ? '' : 'opacity-70 hover:opacity-100')} style={({ isActive }) => (isActive ? { color: PH.bronze } : {})}>{n.label}</NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <Link to="/real-estate/favorites" className="relative hidden sm:block"><Heart className="w-5 h-5" />{favorites.length > 0 && <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full text-[9px] flex items-center justify-center" style={{ backgroundColor: PH.bronze, color: PH.ink }}>{favorites.length}</span>}</Link>
            <button onClick={() => setOpen(true)} className="md:hidden"><Menu className="w-5 h-5" /></button>
          </div>
        </div>
        {open && (
          <div className="md:hidden fixed inset-0 z-50" style={{ backgroundColor: PH.ink }}>
            <div className="px-5 py-5 flex justify-between items-center border-b" style={{ borderColor: PH.line }}>
              <span className="text-xl" style={dmSerif}>PropertyHub</span>
              <button onClick={() => setOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <nav className="p-5 space-y-5">
              {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block text-lg">{n.label}</Link>)}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1"><Outlet /></main>

      <footer className="border-t py-10 text-sm" style={{ borderColor: PH.line, opacity: 0.7 }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between gap-3">
          <p>PropertyHub — a Sam Tech Builds industry demo. Not a real brokerage.</p>
          <Link to="/real-estate/admin" className="hover:underline">Agent Portal →</Link>
        </div>
      </footer>
    </div>
  );
}

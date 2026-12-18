import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, MapPin, GitCompare } from 'lucide-react';
import { useStore } from '@/demos/motor-dealer/hooks/useStore';
import { cn } from '@/shared/utils/cn';

const MD = {
  bg: '#101014',
  panel: '#17171c',
  border: '#2a2a32',
  accent: '#b4232f',
  accentLight: '#d93b47',
} as const;

const serif = { fontFamily: "'Fraunces', Georgia, serif" } as const;

const navLinks = [
  { to: '/motor-dealer', label: 'Home', exact: true },
  { to: '/motor-dealer/inventory', label: 'Inventory' },
  { to: '/motor-dealer/compare', label: 'Compare' },
  { to: '/motor-dealer/test-drive', label: 'Test Drive' },
  { to: '/motor-dealer/contact', label: 'Locations' },
];

export function StorefrontLayout() {
  const { compareIds } = useStore();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (to: string, exact?: boolean) =>
    exact ? location.pathname === to : location.pathname.startsWith(to);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: MD.bg, color: '#f2f1ee' }}>
      <header className="sticky top-0 z-50 backdrop-blur-md" style={{ backgroundColor: 'rgba(16,16,20,0.9)', borderBottom: `1px solid ${MD.border}` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/motor-dealer" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs" style={{ backgroundColor: MD.accent }}>
                MD
              </div>
              <span className="text-lg tracking-tight" style={serif}>MotorDealer</span>
            </Link>

            <nav className="hidden md:flex items-center gap-7">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={cn(
                    'text-sm transition-colors relative py-1',
                    isActive(link.to, link.exact) ? 'text-white' : 'text-white/60 hover:text-white',
                  )}
                >
                  {link.label}
                  {link.to === '/motor-dealer/compare' && compareIds.length > 0 && (
                    <span className="ml-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white" style={{ backgroundColor: MD.accent }}>
                      {compareIds.length}
                    </span>
                  )}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                to="/motor-dealer/admin"
                className="hidden sm:inline-flex px-4 py-2 rounded-full text-xs font-semibold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: MD.accent }}
              >
                Dealer Admin
              </Link>
              <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-white/70">
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden"
              style={{ borderTop: `1px solid ${MD.border}` }}
            >
              <div className="px-4 py-3 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className="px-2 py-2.5 text-sm text-white/80 hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  to="/motor-dealer/admin"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 px-3 py-2.5 rounded-full text-sm font-semibold text-white text-center"
                  style={{ backgroundColor: MD.accent }}
                >
                  Dealer Admin
                </Link>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer style={{ backgroundColor: '#0a0a0d', borderTop: `1px solid ${MD.border}` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
            <div>
              <span className="text-lg" style={serif}>MotorDealer</span>
              <p className="mt-3 text-sm text-white/50 leading-relaxed max-w-xs">
                A premium vehicle showroom demo — new and used motorcycles and cars, test-drive
                bookings and dealership enquiries, all simulated.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">Explore</h4>
              <div className="space-y-2 text-sm text-white/50">
                <Link to="/motor-dealer/inventory" className="block hover:text-white transition-colors">Inventory</Link>
                <Link to="/motor-dealer/compare" className="block hover:text-white transition-colors">Compare Vehicles</Link>
                <Link to="/motor-dealer/test-drive" className="block hover:text-white transition-colors">Book a Test Drive</Link>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">Get in Touch</h4>
              <div className="space-y-2 text-sm text-white/50">
                <p className="flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> +91 98765 11000 (Demo)</p>
                <p className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" /> Metro City &amp; Port Grove</p>
                <Link to="/motor-dealer/compare" className="flex items-center gap-2 hover:text-white transition-colors">
                  <GitCompare className="w-3.5 h-3.5" /> Compare up to 3 vehicles
                </Link>
              </div>
            </div>
          </div>
          <div className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/35" style={{ borderTop: `1px solid ${MD.border}` }}>
            <p>This is a demo application. All vehicles, prices and bookings are fictional.</p>
            <p>Built by Sam Tech Builds</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export { MD, serif };

import { useState } from 'react';
import { Outlet, Link, NavLink } from 'react-router-dom';
import { Menu, X, ShoppingCart, Building2 } from 'lucide-react';
import { useStore } from '@/demos/wholesale/hooks/useStore';

export const WS = { ink: '#0f172a', slate: '#1e293b', line: '#334155', blue: '#2563eb', blueLight: '#3b82f6', bg: '#f8fafc' } as const;
export const mono = { fontFamily: "'JetBrains Mono', ui-monospace, monospace" };

const NAV = [
  { to: '/wholesale', label: 'Home', end: true },
  { to: '/wholesale/catalogue', label: 'Catalogue' },
  { to: '/wholesale/cart', label: 'Bulk Order' },
  { to: '/wholesale/account', label: 'Account' },
  { to: '/wholesale/contact', label: 'Bulk Enquiry' },
];

export function StorefrontLayout() {
  const { cart } = useStore();
  const [open, setOpen] = useState(false);
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: WS.bg }}>
      <div className="text-center text-xs py-1.5 text-white" style={{ backgroundColor: WS.ink }}>
        TradeLink B2B — Demo Wholesale Platform. All accounts, orders and pricing are fictional.
      </div>
      <header className="sticky top-0 z-40 border-b" style={{ backgroundColor: WS.slate, borderColor: WS.line }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/wholesale" className="flex items-center gap-2 text-white font-semibold">
            <div className="w-8 h-8 rounded flex items-center justify-center" style={{ backgroundColor: WS.blue }}>
              <Building2 className="w-4 h-4 text-white" />
            </div>
            <span>TradeLink <span style={{ color: WS.blueLight }}>B2B</span></span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.end}
                className={({ isActive }) => `text-sm transition-colors ${isActive ? 'text-white font-medium' : 'text-slate-400 hover:text-white'}`}
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/wholesale/cart" className="relative flex items-center gap-1.5 px-3 py-1.5 rounded text-sm font-medium text-white" style={{ backgroundColor: WS.blue }}>
              <ShoppingCart className="w-4 h-4" /> <span className="hidden sm:inline">Bulk Order</span>
              {cartCount > 0 && <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-amber-500 text-white text-[10px] flex items-center justify-center">{cartCount}</span>}
            </Link>
            <button onClick={() => setOpen(!open)} className="md:hidden text-white"><Menu className="w-5 h-5" /></button>
          </div>
        </div>
        {open && (
          <div className="md:hidden border-t px-4 py-3 space-y-2" style={{ borderColor: WS.line, backgroundColor: WS.slate }}>
            <button onClick={() => setOpen(false)} className="text-white/60 mb-2"><X className="w-4 h-4" /></button>
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block text-sm text-slate-300 py-1">{n.label}</Link>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t py-8 text-sm" style={{ backgroundColor: WS.slate, borderColor: WS.line, color: '#94a3b8' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between gap-3">
          <p>TradeLink B2B — a Sam Tech Builds industry demo. Not a real wholesale supplier.</p>
          <Link to="/wholesale/admin" className="hover:text-white" style={mono}>Supplier Admin →</Link>
        </div>
      </footer>
    </div>
  );
}

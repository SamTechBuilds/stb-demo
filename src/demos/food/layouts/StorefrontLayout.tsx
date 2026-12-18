import { useState } from 'react';
import { Outlet, Link, NavLink } from 'react-router-dom';
import { Menu, X, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { useStore } from '@/demos/food/hooks/useStore';

export const FO = { bg: '#fffaf6', ink: '#2b1a12', red: '#e2341a', redTint: '#fdece8', amber: '#ffb648', line: '#f0e3da' } as const;
export const friendly = { fontFamily: "'Sora', sans-serif" };

const NAV = [
  { to: '/food/restaurants', label: 'Restaurants' },
  { to: '/food/track', label: 'Track Order' },
  { to: '/food/contact', label: 'Contact' },
];

export function StorefrontLayout() {
  const { cart } = useStore();
  const [open, setOpen] = useState(false);
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: FO.bg, color: FO.ink, ...friendly }}>
      <header className="sticky top-0 z-40 border-b" style={{ borderColor: FO.line, backgroundColor: `${FO.bg}f5` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <Link to="/food" className="flex items-center gap-2 text-xl font-extrabold">
            <span className="w-9 h-9 rounded-full flex items-center justify-center text-white" style={{ backgroundColor: FO.red }}><UtensilsCrossed className="w-5 h-5" /></span>
            FoodOrder
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => (isActive ? '' : 'opacity-70 hover:opacity-100')} style={({ isActive }) => (isActive ? { color: FO.red } : {})}>{n.label}</NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <Link to="/food/cart" className="relative px-4 py-2 rounded-full text-sm font-bold text-white flex items-center gap-2" style={{ backgroundColor: FO.red }}>
              <ShoppingBag className="w-4 h-4" /> Cart
              {cartCount > 0 && <span className="w-5 h-5 rounded-full text-[10px] flex items-center justify-center" style={{ backgroundColor: FO.amber, color: FO.ink }}>{cartCount}</span>}
            </Link>
            <button onClick={() => setOpen(true)} className="md:hidden"><Menu className="w-5 h-5" /></button>
          </div>
        </div>
        {open && (
          <div className="md:hidden fixed inset-0 z-50" style={{ backgroundColor: FO.bg }}>
            <div className="px-5 py-5 flex justify-between items-center border-b" style={{ borderColor: FO.line }}>
              <span className="text-xl font-extrabold">FoodOrder</span>
              <button onClick={() => setOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <nav className="p-5 space-y-5">
              {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block text-lg font-semibold">{n.label}</Link>)}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1"><Outlet /></main>

      <footer className="border-t py-10 text-sm" style={{ borderColor: FO.line }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between gap-3 opacity-70">
          <p>FoodOrder — a Sam Tech Builds industry demo. Not a real delivery service.</p>
          <Link to="/food/admin" className="hover:underline">Restaurant Admin →</Link>
        </div>
      </footer>
    </div>
  );
}

import { useState } from 'react';
import { Outlet, Link, NavLink } from 'react-router-dom';
import { Menu, X, ShoppingBag, Heart, Search } from 'lucide-react';
import { useStore } from '@/demos/retail/hooks/useStore';

export const RS = { bg: '#faf8f4', ink: '#191714', line: '#e4ddd0', accent: '#1d4a3f', gold: '#b8863a' } as const;
export const serif = { fontFamily: "'Playfair Display', Georgia, serif" };

const NAV = [
  { to: '/retail/shop', label: 'Shop' },
  { to: '/retail/wishlist', label: 'Wishlist' },
  { to: '/retail/account', label: 'Account' },
];

export function StorefrontLayout() {
  const { cart, wishlist } = useStore();
  const [open, setOpen] = useState(false);
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: RS.bg, color: RS.ink }}>
      <header className="sticky top-0 z-40 border-b backdrop-blur" style={{ borderColor: RS.line, backgroundColor: `${RS.bg}f2` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <button onClick={() => setOpen(true)} className="md:hidden"><Menu className="w-5 h-5" /></button>
          <Link to="/retail" className="text-2xl tracking-wide" style={serif}>RetailSphere</Link>
          <nav className="hidden md:flex items-center gap-8 text-sm tracking-wide">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => `uppercase text-xs tracking-[0.15em] transition-colors ${isActive ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}>{n.label}</NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <Search className="w-4 h-4 hidden sm:block opacity-60" />
            <Link to="/retail/wishlist" className="relative"><Heart className="w-5 h-5" />{wishlist.length > 0 && <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full text-[9px] flex items-center justify-center text-white" style={{ backgroundColor: RS.accent }}>{wishlist.length}</span>}</Link>
            <Link to="/retail/cart" className="relative"><ShoppingBag className="w-5 h-5" />{cartCount > 0 && <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full text-[9px] flex items-center justify-center text-white" style={{ backgroundColor: RS.accent }}>{cartCount}</span>}</Link>
          </div>
        </div>
        {open && (
          <div className="md:hidden fixed inset-0 z-50" style={{ backgroundColor: RS.bg }}>
            <div className="px-5 py-5 flex justify-between items-center border-b" style={{ borderColor: RS.line }}>
              <span className="text-xl" style={serif}>RetailSphere</span>
              <button onClick={() => setOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <nav className="p-5 space-y-5">
              {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block text-lg" style={serif}>{n.label}</Link>)}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1"><Outlet /></main>

      <footer className="border-t py-10 text-sm" style={{ borderColor: RS.line }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between gap-3 opacity-70">
          <p>RetailSphere — a Sam Tech Builds industry demo. Not a real retailer.</p>
          <Link to="/retail/admin" className="hover:underline">Retail Admin →</Link>
        </div>
      </footer>
    </div>
  );
}

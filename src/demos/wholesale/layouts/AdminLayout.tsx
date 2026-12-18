import { useState } from 'react';
import { Outlet, Link, NavLink } from 'react-router-dom';
import { Menu, X, LayoutGrid, Package, ClipboardList, MessageSquare, Users, RotateCcw } from 'lucide-react';
import { useStore } from '@/demos/wholesale/hooks/useStore';

const LINKS = [
  { to: '/wholesale/admin', label: 'Overview', icon: LayoutGrid, end: true },
  { to: '/wholesale/admin/products', label: 'Catalogue', icon: Package },
  { to: '/wholesale/admin/orders', label: 'Bulk Orders', icon: ClipboardList },
  { to: '/wholesale/admin/enquiries', label: 'Enquiries', icon: MessageSquare },
  { to: '/wholesale/admin/accounts', label: 'Accounts', icon: Users },
];

export function AdminLayout() {
  const { resetDemo } = useStore();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-slate-100">
      <aside className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <div className="h-16 flex items-center justify-between px-5 border-b border-white/10">
          <span className="font-semibold">TradeLink Admin</span>
          <button onClick={() => setOpen(false)} className="md:hidden"><X className="w-5 h-5" /></button>
        </div>
        <nav className="p-3 space-y-1">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setOpen(false)}
              className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-colors ${isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-white/5'}`}>
              <l.icon className="w-4 h-4" /> {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-white/10 space-y-1">
          <button onClick={resetDemo} className="w-full flex items-center gap-2 px-3 py-2 rounded text-sm text-slate-400 hover:bg-white/5"><RotateCcw className="w-4 h-4" /> Reset Demo Data</button>
          <Link to="/wholesale" className="block px-3 py-2 rounded text-sm text-slate-400 hover:bg-white/5">← Back to Site</Link>
        </div>
      </aside>
      {open && <div className="fixed inset-0 bg-black/40 z-40 md:hidden" onClick={() => setOpen(false)} />}

      <div className="flex-1 md:ml-0 min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6">
          <button onClick={() => setOpen(true)} className="md:hidden text-slate-600"><Menu className="w-5 h-5" /></button>
          <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded px-2.5 py-1">Demo admin — all data is fictional.</p>
          <div className="w-8 h-8 rounded-full bg-slate-900 text-white text-xs flex items-center justify-center font-semibold">SA</div>
        </header>
        <main className="p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

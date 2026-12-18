import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Car, CalendarCheck, MessageSquare, Users, BarChart3,
  Menu, X, LogOut, RotateCcw,
} from 'lucide-react';
import { useStore } from '@/demos/motor-dealer/hooks/useStore';
import { cn } from '@/shared/utils/cn';

const MD_ACCENT = '#b4232f';

const sidebarLinks = [
  { to: '/motor-dealer/admin', label: 'Overview', icon: LayoutDashboard, exact: true },
  { to: '/motor-dealer/admin/inventory', label: 'Inventory', icon: Car },
  { to: '/motor-dealer/admin/bookings', label: 'Test Drives', icon: CalendarCheck },
  { to: '/motor-dealer/admin/enquiries', label: 'Enquiries', icon: MessageSquare },
  { to: '/motor-dealer/admin/customers', label: 'Customers', icon: Users },
  { to: '/motor-dealer/admin/reports', label: 'Reports', icon: BarChart3 },
];

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { resetDemo } = useStore();

  const isActive = (to: string, exact?: boolean) =>
    exact ? location.pathname === to : location.pathname.startsWith(to);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f6f5f3' }}>
      <div className="text-xs text-center py-1.5 font-medium" style={{ backgroundColor: '#fdf1e8', color: '#9a4b1e' }}>
        Dealer Admin Demo — All vehicles, bookings and enquiries are fictional.
      </div>

      <div className="flex">
        <aside
          className={cn(
            'fixed inset-y-0 left-0 z-50 w-64 flex flex-col pt-7 transition-transform duration-200 lg:translate-x-0 lg:static lg:z-auto',
            sidebarOpen ? 'translate-x-0' : '-translate-x-full',
          )}
          style={{ top: '30px', backgroundColor: '#17171c', color: '#cfcfd6' }}
        >
          <div className="px-5 mb-8 flex items-center justify-between">
            <Link to="/motor-dealer/admin" className="flex items-center gap-2 text-white font-semibold text-base">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" style={{ backgroundColor: MD_ACCENT }}>MD</div>
              Dealer Admin
            </Link>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 text-white/60"><X className="w-5 h-5" /></button>
          </div>

          <nav className="flex-1 px-3 space-y-1">
            {sidebarLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.to, link.exact);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors"
                  style={active ? { backgroundColor: 'rgba(180,35,47,0.18)', color: '#f08b92' } : { color: '#8c8c96' }}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="p-3 space-y-1 mt-auto" style={{ borderTop: '1px solid #2a2a32' }}>
            <button
              onClick={() => { resetDemo(); setSidebarOpen(false); }}
              className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-white/50 hover:bg-white/5 transition-colors"
            >
              <RotateCcw className="w-5 h-5 shrink-0" /> Reset Demo Data
            </button>
            <button
              onClick={() => { navigate('/motor-dealer'); setSidebarOpen(false); }}
              className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-white/50 hover:bg-white/5 transition-colors"
            >
              <LogOut className="w-5 h-5 shrink-0" /> Back to Site
            </button>
          </div>
        </aside>

        {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

        <div className="flex-1 min-w-0">
          <header className="bg-white border-b sticky top-0 z-30 h-14 flex items-center px-4 lg:px-6 gap-3" style={{ borderColor: '#e5e3df' }}>
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-1.5 rounded-lg text-navy-500 hover:bg-navy-50">
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-sm font-semibold" style={{ color: '#1a1a1e' }}>
              {sidebarLinks.find((l) => isActive(l.to, l.exact))?.label ?? 'Admin'}
            </h1>
            <div className="ml-auto flex items-center gap-3">
              <div className="w-8 h-8 rounded-full text-white flex items-center justify-center text-xs font-bold" style={{ backgroundColor: MD_ACCENT }}>DA</div>
              <div className="hidden sm:block text-right">
                <p className="text-xs font-medium" style={{ color: '#1a1a1e' }}>Dealer Admin</p>
                <p className="text-[10px] text-navy-400">admin@motordealer.demo</p>
              </div>
            </div>
          </header>
          <div className="p-4 lg:p-6">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

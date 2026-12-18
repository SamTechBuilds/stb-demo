import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  MessageSquare,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  Wrench,
  RotateCcw,
} from 'lucide-react';
import { useStore } from '@/demos/auto-parts/hooks/useStore';
import { cn } from '@/shared/utils/cn';

const sidebarLinks = [
  { to: '/auto-parts/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { to: '/auto-parts/admin/products', label: 'Products', icon: Package },
  { to: '/auto-parts/admin/orders', label: 'Orders', icon: ShoppingBag },
  { to: '/auto-parts/admin/customers', label: 'Customers', icon: Users },
  { to: '/auto-parts/admin/enquiries', label: 'Enquiries', icon: MessageSquare },
  { to: '/auto-parts/admin/reports', label: 'Reports', icon: BarChart3 },
  { to: '/auto-parts/admin/settings', label: 'Settings', icon: Settings },
];

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { resetDemo } = useStore();

  const isActive = (to: string, exact?: boolean) =>
    exact ? location.pathname === to : location.pathname.startsWith(to);

  return (
    <div className="min-h-screen bg-navy-50">
      {/* Demo banner */}
      <div className="bg-amber-50 border-b border-amber-200 text-amber-800 text-xs text-center py-1.5 font-medium">
        Admin Dashboard Demo — All data is fictional. No real transactions.
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={cn(
            'fixed inset-y-0 left-0 z-50 w-64 bg-navy-900 text-navy-300 flex flex-col pt-7 transition-transform duration-200 lg:translate-x-0 lg:static lg:z-auto',
            sidebarOpen ? 'translate-x-0' : '-translate-x-full',
          )}
          style={{ top: '30px' }} // below demo banner
        >
          <div className="px-5 mb-8 flex items-center justify-between">
            <Link
              to="/auto-parts/admin"
              className="flex items-center gap-2 text-white font-bold text-lg"
            >
              <div className="w-8 h-8 rounded-lg bg-accent-500 flex items-center justify-center">
                <Wrench className="w-4 h-4 text-white" />
              </div>
              <span className="font-display">
                AP<span className="text-accent-400"> Admin</span>
              </span>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 rounded text-navy-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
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
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                    active
                      ? 'bg-accent-500/15 text-accent-400'
                      : 'text-navy-400 hover:bg-navy-800 hover:text-navy-200',
                  )}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="p-3 space-y-1 border-t border-navy-800 mt-auto">
            <button
              onClick={() => {
                resetDemo();
                setSidebarOpen(false);
              }}
              className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-navy-400 hover:bg-navy-800 hover:text-navy-200 transition-colors"
            >
              <RotateCcw className="w-5 h-5 shrink-0" />
              Reset Demo Data
            </button>
            <button
              onClick={() => {
                navigate('/auto-parts');
                setSidebarOpen(false);
              }}
              className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-navy-400 hover:bg-navy-800 hover:text-navy-200 transition-colors"
            >
              <LogOut className="w-5 h-5 shrink-0" />
              Back to Store
            </button>
          </div>
        </aside>

        {/* Overlay for mobile sidebar */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-navy-950/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {/* Top bar */}
          <header className="bg-white border-b border-navy-200 sticky top-0 z-30 h-14 flex items-center px-4 lg:px-6 gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 rounded-lg text-navy-500 hover:bg-navy-50"
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-sm font-semibold text-navy-900">
              {sidebarLinks.find((l) => isActive(l.to, l.exact))?.label ??
                'Admin'}
            </h1>

            <div className="ml-auto flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-accent-100 text-accent-700 flex items-center justify-center text-xs font-bold">
                DA
              </div>
              <div className="hidden sm:block text-right">
                <p className="text-xs font-medium text-navy-900">Demo Admin</p>
                <p className="text-[10px] text-navy-400">admin@demo.store</p>
              </div>
            </div>
          </header>

          {/* Page */}
          <div className="p-4 lg:p-6">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

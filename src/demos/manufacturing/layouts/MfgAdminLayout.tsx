import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Package, FileText, Users, BarChart3,
  Settings, Menu, ArrowLeft, RotateCcw,
} from 'lucide-react';
import { useManufacturingStore } from '../hooks/useManufacturingStore';
import { useToast } from '@/shared/hooks/useToast';

const IC = { blue: '#2563EB', carbon: '#0C0C0C', graphite: '#1C1C1E', forge: '#E8540C' } as const;

const SIDEBAR = [
  { label: 'Dashboard', to: '/manufacturing/admin', icon: LayoutDashboard },
  { label: 'Products', to: '/manufacturing/admin/products', icon: Package },
  { label: 'RFQ Management', to: '/manufacturing/admin/rfqs', icon: FileText },
  { label: 'Customers', to: '/manufacturing/admin/customers', icon: Users },
  { label: 'Reports', to: '/manufacturing/admin/reports', icon: BarChart3 },
  { label: 'Settings', to: '/manufacturing/admin/settings', icon: Settings },
];

export function MfgAdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { resetDemo } = useManufacturingStore();
  const { toast } = useToast();

  return (
    <div className="min-h-screen bg-zinc-100 flex" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-60 flex flex-col transition-transform lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ backgroundColor: IC.carbon }}
      >
        <div className="h-16 flex items-center gap-2.5 px-4 border-b-2 border-zinc-800">
          <div
            className="w-8 h-8 flex items-center justify-center text-white text-xs"
            style={{ backgroundColor: IC.blue, fontFamily: "'Space Grotesk', system-ui", fontWeight: 700 }}
          >
            IC
          </div>
          <div>
            <p className="text-white text-sm font-bold leading-tight" style={{ fontFamily: "'Space Grotesk', system-ui" }}>
              IndustryConnect
            </p>
            <p className="font-mono text-[10px] tracking-[0.15em] uppercase" style={{ color: IC.blue }}>
              Admin Panel
            </p>
          </div>
        </div>

        <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
          {SIDEBAR.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? 'text-white border-l-2'
                    : 'text-zinc-500 hover:text-zinc-300 border-l-2 border-transparent'
                }`}
                style={active ? { borderColor: IC.blue, backgroundColor: 'rgba(37,99,235,0.1)' } : undefined}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t-2 border-zinc-800 space-y-2">
          <Link
            to="/manufacturing"
            className="flex items-center gap-2 text-xs text-zinc-600 hover:text-zinc-400 transition-colors font-mono"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Website
          </Link>
          <button
            onClick={() => { resetDemo(); toast('Demo data reset', 'success'); }}
            className="flex items-center gap-2 text-xs text-zinc-600 hover:text-zinc-400 transition-colors font-mono"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Data
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 lg:ml-60 flex flex-col">
        {/* Demo banner */}
        <div
          className="text-white text-center py-1 font-mono text-[10px] tracking-[0.15em] uppercase"
          style={{ backgroundColor: IC.carbon }}
        >
          Demo Admin Dashboard — All data is fictional
        </div>
        <header className="h-14 bg-white border-b-2 border-zinc-200 flex items-center justify-between px-4 sticky top-0 z-20">
          <button className="lg:hidden p-1.5" onClick={() => setSidebarOpen(true)}>
            <Menu className="w-5 h-5 text-zinc-600" />
          </button>
          <div className="hidden lg:block" />
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 flex items-center justify-center text-xs font-bold text-white"
              style={{ backgroundColor: IC.graphite }}
            >
              A
            </div>
            <span className="text-sm text-zinc-600 font-medium">Admin</span>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

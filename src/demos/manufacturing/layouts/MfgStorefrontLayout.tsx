import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, ArrowRight } from 'lucide-react';

const NAV = [
  { label: 'Home', to: '/manufacturing' },
  { label: 'About', to: '/manufacturing/about' },
  { label: 'Products', to: '/manufacturing/products' },
  { label: 'Capabilities', to: '/manufacturing/capabilities' },
  { label: 'Industries', to: '/manufacturing/industries' },
  { label: 'Contact', to: '/manufacturing/contact' },
];

const IC = {
  carbon: '#0C0C0C',
  graphite: '#1C1C1E',
  forge: '#E8540C',
  steel: '#71717A',
  concrete: '#F4F4F5',
} as const;

export function MfgStorefrontLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const loc = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-white" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Utility bar */}
      <div style={{ background: IC.carbon }} className="text-zinc-500 text-xs py-1.5">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <span className="flex items-center gap-5">
            <span className="flex items-center gap-1.5"><Phone className="w-3 h-3" /> +91 44 2000 0000</span>
            <span className="hidden sm:flex items-center gap-1.5"><Mail className="w-3 h-3" /> enquiry@industryconnect-demo.com</span>
          </span>
          <span style={{ color: IC.forge }} className="font-mono text-[10px] tracking-wider uppercase">Demo Platform</span>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b-2 border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/manufacturing" className="flex items-center gap-3">
            <div
              className="w-10 h-10 flex items-center justify-center font-bold text-sm text-white"
              style={{ background: IC.forge, fontFamily: "'Space Grotesk', system-ui" }}
            >
              IC
            </div>
            <div>
              <p className="text-zinc-900 font-bold text-base leading-tight" style={{ fontFamily: "'Space Grotesk', system-ui" }}>
                IndustryConnect
              </p>
              <p className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase">Manufacturing Solutions</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((n) => {
              const active = loc.pathname === n.to || (n.to !== '/manufacturing' && loc.pathname.startsWith(n.to));
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className="relative px-3 py-2 text-sm font-medium transition-colors"
                  style={{ color: active ? IC.forge : '#3f3f46' }}
                >
                  {n.label}
                  {active && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5" style={{ background: IC.forge }} />
                  )}
                </Link>
              );
            })}
            <Link
              to="/manufacturing/rfq"
              className="ml-3 px-5 py-2 text-white text-sm font-semibold flex items-center gap-2 transition-colors hover:opacity-90"
              style={{ background: IC.forge }}
            >
              Request Quotation <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </nav>

          <button className="lg:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="lg:hidden border-t-2 border-zinc-200 bg-white px-4 pb-4">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-sm font-medium border-b border-zinc-100"
                style={{ color: loc.pathname === n.to ? IC.forge : '#3f3f46' }}
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/manufacturing/rfq"
              onClick={() => setMobileOpen(false)}
              className="block mt-3 px-5 py-2.5 text-white text-sm font-semibold text-center"
              style={{ background: IC.forge }}
            >
              Request Quotation
            </Link>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer style={{ background: IC.carbon }} className="text-zinc-400">
        {/* Top rule */}
        <div className="h-1" style={{ background: IC.forge }} />

        <div className="max-w-7xl mx-auto px-4 py-14 grid md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 flex items-center justify-center text-white font-bold text-xs" style={{ background: IC.forge, fontFamily: "'Space Grotesk', system-ui" }}>IC</div>
              <span className="text-white font-bold" style={{ fontFamily: "'Space Grotesk', system-ui" }}>IndustryConnect</span>
            </div>
            <p className="text-sm leading-relaxed text-zinc-500">
              Fictional manufacturing company created by Sam Tech Builds to demonstrate industrial B2B platform capabilities.
            </p>
          </div>
          <div>
            <p className="text-xs font-mono tracking-widest uppercase text-zinc-500 mb-4">Navigation</p>
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className="block text-sm py-1.5 hover:text-white transition-colors">{n.label}</Link>
            ))}
          </div>
          <div>
            <p className="text-xs font-mono tracking-widest uppercase text-zinc-500 mb-4">Platform</p>
            <Link to="/manufacturing/rfq" className="block text-sm py-1.5 hover:text-white transition-colors">Request Quotation</Link>
            <Link to="/manufacturing/admin" className="block text-sm py-1.5 hover:text-white transition-colors">Admin Dashboard</Link>
            <Link to="/" className="block text-sm py-1.5 hover:text-white transition-colors">STB Showroom</Link>
          </div>
          <div>
            <p className="text-xs font-mono tracking-widest uppercase text-zinc-500 mb-4">Contact</p>
            <p className="text-sm">+91 44 2000 0000</p>
            <p className="text-sm mt-1">enquiry@industryconnect-demo.com</p>
            <p className="text-sm mt-3 text-zinc-500">Industrial Area, Fictional District<br />Chennai, Tamil Nadu 600001</p>
          </div>
        </div>
        <div className="border-t border-zinc-800">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-2 text-[10px] text-zinc-600 font-mono">
            <span>All company names, products, prices and data are fictional — demo only.</span>
            <span>Built by Sam Tech Builds</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

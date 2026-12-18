import { Link } from 'react-router-dom';
import { ArrowRight, Package, Truck, Shield, Headset } from 'lucide-react';
import { useStore } from '@/demos/wholesale/hooks/useStore';
import { CATEGORIES } from '@/demos/wholesale/data';
import { formatCurrency } from '@/shared/utils/format';
import { WS, mono } from '@/demos/wholesale/layouts/StorefrontLayout';

export function HomePage() {
  const { products } = useStore();
  const featured = products.slice(0, 8);

  return (
    <div>
      <section style={{ backgroundColor: WS.ink }} className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-5 gap-8 items-center">
          <div className="lg:col-span-3">
            <p className="text-xs uppercase tracking-[0.2em] mb-3" style={{ ...mono, color: WS.blueLight }}>Industrial & MRO Supply</p>
            <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-4">
              Bulk procurement for tools, hardware &amp; industrial supplies.
            </h1>
            <p className="text-slate-400 max-w-xl mb-6">
              25 catalogued product lines, tiered volume pricing and account-based ordering — built for procurement teams who buy by the box, not the piece.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/wholesale/catalogue" className="inline-flex items-center gap-2 px-5 py-2.5 rounded text-sm font-semibold text-white" style={{ backgroundColor: WS.blue }}>
                Browse Catalogue <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/wholesale/contact" className="inline-flex items-center gap-2 px-5 py-2.5 rounded text-sm font-semibold text-white border border-white/20">
                Request Bulk Quote
              </Link>
            </div>
          </div>
          <div className="lg:col-span-2 grid grid-cols-2 gap-3">
            {[
              { label: 'SKUs Listed', value: '25' },
              { label: 'Categories', value: CATEGORIES.length.toString() },
              { label: 'Min. Lead Time', value: '1-2 days' },
              { label: 'Tiered Pricing', value: 'Up to 3 tiers' },
            ].map((s) => (
              <div key={s.label} className="rounded border border-white/10 p-4" style={{ backgroundColor: WS.slate }}>
                <p className="text-2xl font-bold text-white" style={mono}>{s.value}</p>
                <p className="text-xs text-slate-400 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {CATEGORIES.map((c) => (
            <Link key={c} to={`/wholesale/catalogue?category=${encodeURIComponent(c)}`} className="p-4 rounded border border-slate-200 bg-white hover:border-blue-400 transition-colors">
              <p className="text-sm font-semibold text-slate-800">{c}</p>
              <p className="text-xs text-slate-400 mt-1">{products.filter((p) => p.category === c).length} products</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="py-14 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900">Popular Products</h2>
            <Link to="/wholesale/catalogue" className="text-sm font-medium" style={{ color: WS.blue }}>View all →</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {featured.map((p) => (
              <Link key={p.id} to={`/wholesale/product/${p.sku}`} className="group border border-slate-200 rounded overflow-hidden hover:border-blue-400 transition-colors">
                <div className="aspect-square bg-slate-50 overflow-hidden">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                </div>
                <div className="p-3">
                  <p className="text-[10px] uppercase tracking-wide text-slate-400" style={mono}>{p.sku}</p>
                  <p className="text-sm font-medium text-slate-800 line-clamp-2 mt-0.5">{p.name}</p>
                  <p className="text-sm font-bold text-slate-900 mt-1">{formatCurrency(p.unitPrice)}<span className="text-xs font-normal text-slate-400">/{p.unit}</span></p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-4 gap-6">
          {[
            { icon: Package, title: 'Volume Pricing', text: 'Tiered rates that drop automatically as order quantity increases.' },
            { icon: Truck, title: 'Reliable Lead Times', text: 'Published lead times per SKU so procurement can plan with confidence.' },
            { icon: Shield, title: 'Account-Based Ordering', text: 'Purchase orders, credit terms and order history tied to your account.' },
            { icon: Headset, title: 'Bulk Enquiry Desk', text: 'A dedicated enquiry channel for custom quantities and custom terms.' },
          ].map((f) => (
            <div key={f.title}>
              <div className="w-10 h-10 rounded flex items-center justify-center mb-3" style={{ backgroundColor: '#dbeafe' }}>
                <f.icon className="w-5 h-5" style={{ color: WS.blue }} />
              </div>
              <h3 className="text-sm font-semibold text-slate-900 mb-1">{f.title}</h3>
              <p className="text-sm text-slate-500">{f.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

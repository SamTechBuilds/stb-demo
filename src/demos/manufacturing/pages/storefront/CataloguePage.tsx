import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Grid3X3, List } from 'lucide-react';
import { motion } from 'framer-motion';
import { useManufacturingStore } from '../../hooks/useManufacturingStore';
import { CATEGORIES } from '../../data/products';

const IC = { forge: '#E8540C' } as const;

export function CataloguePage() {
  const [params] = useSearchParams();
  const { products } = useManufacturingStore();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(params.get('category') ?? '');
  const [status, setStatus] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (category && p.category !== category) return false;
      if (status && p.status !== status) return false;
      if (search) {
        const q = search.toLowerCase();
        return p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      }
      return true;
    });
  }, [products, category, status, search]);

  return (
    <div>
      {/* Header */}
      <section className="bg-zinc-900 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <p className="font-mono text-xs tracking-[0.2em] uppercase mb-2" style={{ color: IC.forge }}>Product Catalogue</p>
          <h1 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', system-ui" }}>
            Industrial Equipment &amp; Components
          </h1>
          <p className="text-zinc-400 mt-2 max-w-xl">Browse our complete range of manufacturing equipment, from CNC machinery to industrial spare components.</p>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b-2 border-zinc-200 bg-white sticky top-16 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search by name or SKU..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm border-2 border-zinc-300 focus:border-zinc-900 outline-none transition-colors font-mono"
            />
          </div>
          <div className="flex items-center gap-1 text-zinc-500">
            <SlidersHorizontal className="w-4 h-4" />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="text-sm border-2 border-zinc-300 py-2 px-3 focus:border-zinc-900 outline-none bg-white"
          >
            <option value="">All Categories</option>
            {CATEGORIES.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="text-sm border-2 border-zinc-300 py-2 px-3 focus:border-zinc-900 outline-none bg-white"
          >
            <option value="">All Status</option>
            <option value="available">Available</option>
            <option value="made-to-order">Made to Order</option>
            <option value="discontinued">Discontinued</option>
          </select>
          <div className="flex border-2 border-zinc-300">
            <button onClick={() => setView('grid')} className={`p-2 ${view === 'grid' ? 'bg-zinc-900 text-white' : 'text-zinc-500 hover:bg-zinc-100'}`}>
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button onClick={() => setView('list')} className={`p-2 border-l-2 border-zinc-300 ${view === 'list' ? 'bg-zinc-900 text-white' : 'text-zinc-500 hover:bg-zinc-100'}`}>
              <List className="w-4 h-4" />
            </button>
          </div>
          <span className="text-xs font-mono text-zinc-400">{filtered.length} items</span>
        </div>
      </section>

      {/* Products */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-zinc-400 font-mono text-sm">No products match your filters.</p>
          </div>
        ) : view === 'grid' ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((p) => (
              <motion.div key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                <Link
                  to={`/manufacturing/products/${p.slug}`}
                  className="group block border-2 border-zinc-200 hover:border-zinc-900 transition-colors"
                >
                  <div className="aspect-[4/3] bg-zinc-100 overflow-hidden">
                    <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="p-4">
                    <p className="font-mono text-[10px] tracking-wider uppercase text-zinc-400 mb-1">{p.category}</p>
                    <p className="font-semibold text-zinc-900 text-sm leading-snug" style={{ fontFamily: "'Space Grotesk', system-ui" }}>
                      {p.name}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="font-mono text-xs text-zinc-400">{p.sku}</span>
                      <span className={`text-[10px] font-mono uppercase px-2 py-0.5 border ${
                        p.status === 'available' ? 'border-emerald-300 text-emerald-700 bg-emerald-50'
                          : p.status === 'made-to-order' ? 'border-amber-300 text-amber-700 bg-amber-50'
                          : 'border-zinc-300 text-zinc-500 bg-zinc-50'
                      }`}>
                        {p.status.replace('-', ' ')}
                      </span>
                    </div>
                    <p className="font-mono text-sm font-semibold text-zinc-900 mt-2">
                      ₹{p.price.toLocaleString('en-IN')}
                      <span className="text-zinc-400 font-normal text-[10px] ml-1">indicative</span>
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="border-2 border-zinc-900 overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="bg-zinc-900 text-white text-xs font-mono uppercase tracking-wider">
                  <th className="p-3 text-left">Product</th>
                  <th className="p-3 text-left border-l-2 border-zinc-700">Category</th>
                  <th className="p-3 text-left border-l-2 border-zinc-700">Price (₹)</th>
                  <th className="p-3 text-left border-l-2 border-zinc-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="border-t-2 border-zinc-200 hover:bg-zinc-50 transition-colors group">
                    <td className="p-3">
                      <Link to={`/manufacturing/products/${p.slug}`} className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-zinc-100 flex-shrink-0 overflow-hidden">
                          <img src={p.images[0]} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-zinc-900 group-hover:text-[#E8540C] transition-colors">{p.name}</p>
                          <p className="text-[10px] font-mono text-zinc-400">{p.sku}</p>
                        </div>
                      </Link>
                    </td>
                    <td className="p-3 border-l-2 border-zinc-200 text-xs text-zinc-600">{p.category}</td>
                    <td className="p-3 border-l-2 border-zinc-200 text-sm font-mono font-semibold">{p.price.toLocaleString('en-IN')}</td>
                    <td className="p-3 border-l-2 border-zinc-200 text-[10px] font-mono uppercase">{p.status.replace('-', ' ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

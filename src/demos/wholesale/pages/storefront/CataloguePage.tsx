import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { useStore } from '@/demos/wholesale/hooks/useStore';
import { CATEGORIES, BRANDS } from '@/demos/wholesale/data';
import { formatCurrency } from '@/shared/utils/format';
import { Badge } from '@/shared/ui';
import { mono } from '@/demos/wholesale/layouts/StorefrontLayout';

const STATUS_BADGE = { 'in-stock': 'success', 'low-stock': 'warning', 'backorder': 'danger' } as const;
const STATUS_LABEL = { 'in-stock': 'In Stock', 'low-stock': 'Low Stock', 'backorder': 'Backorder' } as const;

export function CataloguePage() {
  const { products } = useStore();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const category = params.get('category') ?? '';
  const brand = params.get('brand') ?? '';

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (category && p.category !== category) return false;
      if (brand && p.brand !== brand) return false;
      if (search && !(p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()))) return false;
      return true;
    });
  }, [products, category, brand, search]);

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Product Catalogue</h1>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            aria-label="Search catalogue"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or SKU..."
            className="w-full pl-9 pr-3 py-2 rounded border border-slate-300 text-sm focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <button onClick={() => setShowFilters(!showFilters)} className="sm:hidden flex items-center gap-2 text-sm font-medium text-slate-700 mb-4">
        <SlidersHorizontal className="w-4 h-4" /> Filters
      </button>

      <div className="grid sm:grid-cols-4 gap-6">
        <aside className={`${showFilters ? 'block' : 'hidden'} sm:block space-y-6`}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-2">Category</p>
            <div className="space-y-1">
              <button onClick={() => setParam('category', '')} className={`block w-full text-left text-sm px-2 py-1 rounded ${!category ? 'bg-blue-50 text-blue-700 font-medium' : 'text-slate-600 hover:bg-slate-100'}`}>All Categories</button>
              {CATEGORIES.map((c) => (
                <button key={c} onClick={() => setParam('category', c)} className={`block w-full text-left text-sm px-2 py-1 rounded ${category === c ? 'bg-blue-50 text-blue-700 font-medium' : 'text-slate-600 hover:bg-slate-100'}`}>{c}</button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-2">Brand</p>
            <div className="space-y-1">
              <button onClick={() => setParam('brand', '')} className={`block w-full text-left text-sm px-2 py-1 rounded ${!brand ? 'bg-blue-50 text-blue-700 font-medium' : 'text-slate-600 hover:bg-slate-100'}`}>All Brands</button>
              {BRANDS.map((b) => (
                <button key={b} onClick={() => setParam('brand', b)} className={`block w-full text-left text-sm px-2 py-1 rounded ${brand === b ? 'bg-blue-50 text-blue-700 font-medium' : 'text-slate-600 hover:bg-slate-100'}`}>{b}</button>
              ))}
            </div>
          </div>
        </aside>

        <div className="sm:col-span-3">
          <p className="text-sm text-slate-500 mb-4">{filtered.length} products</p>
          <div className="border border-slate-200 rounded overflow-hidden bg-white">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wide">
                <tr>
                  <th className="text-left px-4 py-3 font-medium">Product</th>
                  <th className="text-left px-4 py-3 font-medium hidden md:table-cell">SKU</th>
                  <th className="text-right px-4 py-3 font-medium">Unit Price</th>
                  <th className="text-right px-4 py-3 font-medium hidden sm:table-cell">MOQ</th>
                  <th className="text-left px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <Link to={`/wholesale/product/${p.sku}`} className="flex items-center gap-3">
                        <img src={p.images[0]} alt="" className="w-10 h-10 rounded object-cover shrink-0 bg-slate-100" />
                        <span className="font-medium text-slate-800 hover:text-blue-600 line-clamp-2">{p.name}</span>
                      </Link>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell text-slate-400" style={mono}>{p.sku}</td>
                    <td className="px-4 py-3 text-right font-semibold text-slate-900">{formatCurrency(p.unitPrice)}<span className="text-xs font-normal text-slate-400">/{p.unit}</span></td>
                    <td className="px-4 py-3 text-right hidden sm:table-cell text-slate-500">{p.moq} {p.unit}{p.moq > 1 ? 's' : ''}</td>
                    <td className="px-4 py-3"><Badge variant={STATUS_BADGE[p.status]}>{STATUS_LABEL[p.status]}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && <p className="text-center py-10 text-slate-400 text-sm">No products match your filters.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, GitCompare, X } from 'lucide-react';
import { useStore } from '@/demos/motor-dealer/hooks/useStore';
import { CATEGORIES, BRANDS } from '@/demos/motor-dealer/data';
import { formatCurrency } from '@/shared/utils/format';
import { MD, serif } from '@/demos/motor-dealer/layouts/StorefrontLayout';
import type { VehicleKind, VehicleCondition } from '@/demos/motor-dealer/types';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'year-desc';

export function InventoryPage() {
  const { vehicles, compareIds, toggleCompare } = useStore();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get('search') ?? '');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sort, setSort] = useState<SortKey>('featured');

  const kindFilter = (params.get('kind') as VehicleKind | null) ?? '';
  const conditionFilter = (params.get('condition') as VehicleCondition | null) ?? '';
  const categoryFilter = params.get('category') ?? '';
  const brandFilter = params.get('brand') ?? '';

  const setFilter = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next);
  };

  const filtered = useMemo(() => {
    let list = vehicles.filter((v) => v.status !== 'sold');
    if (kindFilter) list = list.filter((v) => v.kind === kindFilter);
    if (conditionFilter) list = list.filter((v) => v.condition === conditionFilter);
    if (categoryFilter) list = list.filter((v) => v.category === categoryFilter);
    if (brandFilter) list = list.filter((v) => v.brand === brandFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((v) => v.name.toLowerCase().includes(q) || v.brand.toLowerCase().includes(q) || v.category.toLowerCase().includes(q));
    }
    switch (sort) {
      case 'price-asc': list = [...list].sort((a, b) => a.price - b.price); break;
      case 'price-desc': list = [...list].sort((a, b) => b.price - a.price); break;
      case 'year-desc': list = [...list].sort((a, b) => b.year - a.year); break;
      default: list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [vehicles, kindFilter, conditionFilter, categoryFilter, brandFilter, search, sort]);

  const activeFilterCount = [kindFilter, conditionFilter, categoryFilter, brandFilter].filter(Boolean).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl" style={serif}>Inventory</h1>
        <p className="text-sm text-white/50 mt-1">{filtered.length} vehicles available</p>
      </div>

      {/* Search + sort bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search inventory" placeholder="Search by name, brand or category..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm text-white placeholder:text-white/30 focus:outline-none"
            style={{ backgroundColor: MD.panel, border: `1px solid ${MD.border}` }}
          />
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortKey)}
          className="px-3 py-2.5 rounded-lg text-sm text-white focus:outline-none"
          style={{ backgroundColor: MD.panel, border: `1px solid ${MD.border}` }}
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="year-desc">Newest Year</option>
        </select>
        <button
          onClick={() => setFiltersOpen(!filtersOpen)}
          className="sm:hidden flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm text-white"
          style={{ backgroundColor: MD.panel, border: `1px solid ${MD.border}` }}
        >
          <SlidersHorizontal className="w-4 h-4" /> Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-8">
        {/* Filters sidebar */}
        <aside className={`space-y-6 ${filtersOpen ? 'block' : 'hidden'} sm:block`}>
          <FilterGroup label="Type" value={kindFilter} onChange={(v) => setFilter('kind', v)} options={[['motorcycle', 'Motorcycle'], ['car', 'Car']]} />
          <FilterGroup label="Condition" value={conditionFilter} onChange={(v) => setFilter('condition', v)} options={[['new', 'New'], ['used', 'Used']]} />
          <FilterGroup label="Category" value={categoryFilter} onChange={(v) => setFilter('category', v)} options={CATEGORIES.map((c) => [c, c] as [string, string])} />
          <FilterGroup label="Brand" value={brandFilter} onChange={(v) => setFilter('brand', v)} options={BRANDS.map((b) => [b, b] as [string, string])} />
          {activeFilterCount > 0 && (
            <button onClick={() => setParams({})} className="text-xs underline" style={{ color: MD.accentLight }}>
              Clear all filters
            </button>
          )}
        </aside>

        {/* Results */}
        <div>
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-white/50">No vehicles match your filters.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((v) => (
                <div key={v.id} className="group rounded-xl overflow-hidden relative" style={{ backgroundColor: MD.panel, border: `1px solid ${MD.border}` }}>
                  <button
                    onClick={() => toggleCompare(v.id)}
                    className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur transition-colors"
                    style={{ backgroundColor: compareIds.includes(v.id) ? MD.accent : 'rgba(0,0,0,0.5)' }}
                    aria-label="Add to compare"
                    aria-pressed={compareIds.includes(v.id)}
                  >
                    <GitCompare className="w-4 h-4 text-white" />
                  </button>
                  <Link to={`/motor-dealer/vehicle/${v.slug}`}>
                    <div className="aspect-[4/3] overflow-hidden">
                      <img src={v.images[0]} alt={v.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full text-white/60" style={{ border: `1px solid ${MD.border}` }}>
                          {v.condition === 'new' ? 'New' : `Used · ${v.mileageKm?.toLocaleString()} km`}
                        </span>
                        {v.status === 'reserved' && (
                          <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(180,35,47,0.2)', color: MD.accentLight }}>
                            Reserved
                          </span>
                        )}
                      </div>
                      <h3 className="text-white font-medium leading-snug mb-1">{v.name}</h3>
                      <p className="text-xs text-white/40 mb-2">{v.year} · {v.category}</p>
                      <p className="text-base font-semibold text-white">{formatCurrency(v.price)}</p>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterGroup({
  label, value, onChange, options,
}: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wider text-white/40 mb-2">{label}</p>
      <div className="flex flex-col gap-1">
        <button
          onClick={() => onChange('')}
          className={`text-left text-sm px-2 py-1 rounded transition-colors ${value === '' ? 'text-white' : 'text-white/50 hover:text-white/80'}`}
        >
          All
        </button>
        {options.map(([v, label2]) => (
          <button
            key={v}
            onClick={() => onChange(v)}
            className={`text-left text-sm px-2 py-1 rounded transition-colors flex items-center justify-between ${value === v ? 'text-white' : 'text-white/50 hover:text-white/80'}`}
          >
            {label2}
            {value === v && <X className="w-3 h-3" />}
          </button>
        ))}
      </div>
    </div>
  );
}

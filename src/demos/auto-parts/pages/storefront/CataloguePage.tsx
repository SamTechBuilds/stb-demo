import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import { useStore } from '@/demos/auto-parts/hooks/useStore';
import { CATEGORIES, BRANDS } from '@/demos/auto-parts/data';
import { ProductCard } from './HomePage';
import { Select } from '@/shared/ui';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name' | 'newest';

const sortOptions: Array<{ value: SortKey; label: string }> = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name', label: 'Name A-Z' },
  { value: 'newest', label: 'Newest First' },
];

export function CataloguePage() {
  const { products } = useStore();
  const [params, setParams] = useSearchParams();

  const categorySlug = params.get('category') ?? '';
  const searchQuery = params.get('search') ?? '';
  const [sort, setSort] = useState<SortKey>('featured');
  const [brandFilter, setBrandFilter] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const categoryName = CATEGORIES.find((c) => c.slug === categorySlug)?.name ?? '';

  const filtered = useMemo(() => {
    let list = [...products];

    if (categoryName) list = list.filter((p) => p.category === categoryName);
    if (brandFilter) list = list.filter((p) => p.brand === brandFilter);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.partNumber.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.compatibility.some((c) => c.toLowerCase().includes(q)),
      );
    }

    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
        list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      default:
        list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return list;
  }, [products, categoryName, brandFilter, searchQuery, sort]);

  const activeFilters = [
    categoryName && { label: categoryName, clear: () => setParams({}) },
    brandFilter && { label: brandFilter, clear: () => setBrandFilter('') },
    searchQuery && {
      label: `"${searchQuery}"`,
      clear: () => {
        const next = new URLSearchParams(params);
        next.delete('search');
        setParams(next);
      },
    },
  ].filter(Boolean) as Array<{ label: string; clear: () => void }>;

  return (
    <div className="container-app py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-navy-900 mb-1">
          {categoryName || (searchQuery ? 'Search Results' : 'All Parts')}
        </h1>
        <p className="text-navy-500 text-sm">
          {filtered.length} {filtered.length === 1 ? 'product' : 'products'} found
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <button
          onClick={() => setFiltersOpen(!filtersOpen)}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-navy-300 text-sm text-navy-700 hover:bg-navy-50 transition-colors lg:hidden"
        >
          <SlidersHorizontal className="w-4 h-4" /> Filters
        </button>

        {/* Active filter chips */}
        {activeFilters.map((f) => (
          <span
            key={f.label}
            className="inline-flex items-center gap-1 bg-accent-50 text-accent-700 text-xs font-medium px-2.5 py-1 rounded-full"
          >
            {f.label}
            <button onClick={f.clear} className="hover:text-accent-900">
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}

        <div className="ml-auto">
          <Select
            options={sortOptions}
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="w-44"
          />
        </div>
      </div>

      <div className="flex gap-6">
        {/* Sidebar filters (desktop) */}
        <aside className={`${filtersOpen ? 'block' : 'hidden'} lg:block w-full lg:w-56 shrink-0`}>
          <div className="bg-white rounded-xl border border-navy-200 p-4 space-y-5">
            {/* Search */}
            <div>
              <label className="text-xs font-semibold text-navy-500 uppercase tracking-wider block mb-2">
                Search
              </label>
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
                <input
                  type="text"
                  placeholder="Part name or number"
                  value={searchQuery}
                  onChange={(e) => {
                    const next = new URLSearchParams(params);
                    if (e.target.value) next.set('search', e.target.value);
                    else next.delete('search');
                    setParams(next);
                  }}
                  className="w-full pl-8 pr-3 py-2 rounded-lg border border-navy-300 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500/40"
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="text-xs font-semibold text-navy-500 uppercase tracking-wider block mb-2">
                Category
              </label>
              <div className="space-y-1">
                <button
                  onClick={() => {
                    const next = new URLSearchParams(params);
                    next.delete('category');
                    setParams(next);
                  }}
                  className={`w-full text-left px-2 py-1.5 rounded text-sm transition-colors ${
                    !categorySlug ? 'bg-accent-50 text-accent-700 font-medium' : 'text-navy-600 hover:bg-navy-50'
                  }`}
                >
                  All Categories
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setParams({ category: cat.slug })}
                    className={`w-full text-left px-2 py-1.5 rounded text-sm transition-colors ${
                      categorySlug === cat.slug
                        ? 'bg-accent-50 text-accent-700 font-medium'
                        : 'text-navy-600 hover:bg-navy-50'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Brand */}
            <div>
              <label className="text-xs font-semibold text-navy-500 uppercase tracking-wider block mb-2">
                Brand
              </label>
              <div className="space-y-1 max-h-48 overflow-y-auto">
                <button
                  onClick={() => setBrandFilter('')}
                  className={`w-full text-left px-2 py-1.5 rounded text-sm transition-colors ${
                    !brandFilter ? 'bg-accent-50 text-accent-700 font-medium' : 'text-navy-600 hover:bg-navy-50'
                  }`}
                >
                  All Brands
                </button>
                {BRANDS.map((brand) => (
                  <button
                    key={brand}
                    onClick={() => setBrandFilter(brand)}
                    className={`w-full text-left px-2 py-1.5 rounded text-sm transition-colors ${
                      brandFilter === brand
                        ? 'bg-accent-50 text-accent-700 font-medium'
                        : 'text-navy-600 hover:bg-navy-50'
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Grid */}
        <div className="flex-1 min-w-0">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-navy-400 text-lg mb-2">No products found</p>
              <p className="text-navy-400 text-sm">Try adjusting your filters or search term.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

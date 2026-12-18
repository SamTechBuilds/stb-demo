import { useState, useMemo } from 'react';
import { Search, Plus, Pencil, Trash2, X, ChevronDown } from 'lucide-react';
import { useManufacturingStore } from '../../hooks/useManufacturingStore';
import type { MfgProduct } from '../../types';

const IC = { blue: '#2563EB', carbon: '#0C0C0C', forge: '#E8540C' } as const;

export function ProductsAdminPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useManufacturingStore();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [editing, setEditing] = useState<MfgProduct | null>(null);
  const [adding, setAdding] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const categoryNames = useMemo(() => {
    const s = new Set(products.map((p) => p.category));
    return Array.from(s).sort();
  }, [products]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));
    }
    if (catFilter) list = list.filter((p) => p.category === catFilter);
    return list;
  }, [products, search, catFilter]);

  const blankProduct: Omit<MfgProduct, 'id'> = {
    name: '', slug: '', sku: '', category: categoryNames[0] || '', description: '',
    price: 0, specifications: {}, variants: [], applications: [],
    images: [], status: 'available', featured: false, createdAt: new Date().toISOString(),
  };

  const [form, setForm] = useState<Omit<MfgProduct, 'id'>>(blankProduct);

  const openAdd = () => { setForm({ ...blankProduct, category: categoryNames[0] || '' }); setAdding(true); };
  const openEdit = (p: MfgProduct) => { setForm({ ...p }); setEditing(p); };
  const closeModal = () => { setAdding(false); setEditing(null); };

  const handleSave = () => {
    if (!form.name.trim() || !form.sku.trim()) return;
    if (editing) {
      updateProduct(editing.id, form);
    } else {
      addProduct(form);
    }
    closeModal();
  };

  const handleDelete = (id: string) => { deleteProduct(id); setConfirmDelete(null); };

  const formatPrice = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', system-ui", color: IC.carbon }}>
            Products
          </h1>
          <p className="font-mono text-xs tracking-[0.15em] uppercase text-zinc-500 mt-1">
            {products.length} items in catalogue
          </p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2.5 text-white text-sm font-semibold transition-colors hover:opacity-90"
          style={{ backgroundColor: IC.blue }}
        >
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <input
            type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or SKU..."
            className="w-full pl-10 pr-4 py-2 border-2 border-zinc-200 bg-white text-sm focus:outline-none focus:border-zinc-900"
          />
        </div>
        <div className="relative">
          <select
            value={catFilter} onChange={(e) => setCatFilter(e.target.value)}
            className="appearance-none pl-3 pr-8 py-2 border-2 border-zinc-200 bg-white text-sm focus:outline-none focus:border-zinc-900"
          >
            <option value="">All Categories</option>
            {categoryNames.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border-2 border-zinc-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-zinc-200">
              <th className="text-left px-5 py-3 font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400">SKU</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400">Product</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400">Category</th>
              <th className="text-right px-5 py-3 font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400">Price</th>
              <th className="text-left px-5 py-3 font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400">Status</th>
              <th className="text-right px-5 py-3 font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-b border-zinc-100 hover:bg-zinc-50">
                <td className="px-5 py-3 font-mono text-xs text-zinc-500">{p.sku}</td>
                <td className="px-5 py-3 font-medium" style={{ color: IC.carbon }}>{p.name}</td>
                <td className="px-5 py-3 text-zinc-600">{p.category}</td>
                <td className="px-5 py-3 text-right font-mono text-zinc-700">{formatPrice(p.price)}</td>
                <td className="px-5 py-3">
                  <span
                    className="font-mono text-[10px] tracking-[0.1em] uppercase px-2 py-0.5 border"
                    style={{
                      color: p.status === 'available' ? '#059669' : '#71717A',
                      borderColor: p.status === 'available' ? '#059669' : '#71717A',
                    }}
                  >
                    {p.status}
                  </span>
                </td>
                <td className="px-5 py-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button onClick={() => openEdit(p)} className="p-1.5 text-zinc-400 hover:text-zinc-700 transition-colors">
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    {confirmDelete === p.id ? (
                      <button onClick={() => handleDelete(p.id)} className="px-2 py-0.5 text-[10px] font-mono bg-red-600 text-white hover:bg-red-700">
                        Confirm
                      </button>
                    ) : (
                      <button onClick={() => setConfirmDelete(p.id)} className="p-1.5 text-zinc-400 hover:text-red-600 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="text-center text-zinc-400 py-8 text-sm">No products found</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {(adding || editing) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={closeModal}>
          <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto border-2 border-zinc-900" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-4 border-b-2 border-zinc-200">
              <h2 className="text-lg font-bold" style={{ fontFamily: "'Space Grotesk', system-ui", color: IC.carbon }}>
                {editing ? 'Edit Product' : 'Add Product'}
              </h2>
              <button onClick={closeModal} className="text-zinc-400 hover:text-zinc-700"><X className="w-5 h-5" /></button>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400 mb-1">Product Name *</label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 border-2 border-zinc-200 text-sm focus:outline-none focus:border-zinc-900" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400 mb-1">SKU *</label>
                  <input type="text" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })}
                    className="w-full px-3 py-2 border-2 border-zinc-200 text-sm font-mono focus:outline-none focus:border-zinc-900" />
                </div>
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400 mb-1">Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3 py-2 border-2 border-zinc-200 text-sm bg-white focus:outline-none focus:border-zinc-900">
                    {categoryNames.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400 mb-1">Price (INR)</label>
                <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                  className="w-full px-3 py-2 border-2 border-zinc-200 text-sm font-mono focus:outline-none focus:border-zinc-900" />
              </div>
              <div>
                <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400 mb-1">Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={3} className="w-full px-3 py-2 border-2 border-zinc-200 text-sm focus:outline-none focus:border-zinc-900" />
              </div>
            </div>

            <div className="flex justify-end gap-3 px-5 py-4 border-t-2 border-zinc-200">
              <button onClick={closeModal}
                className="px-4 py-2 border-2 border-zinc-200 text-zinc-600 text-sm font-semibold hover:border-zinc-400 transition-colors">
                Cancel
              </button>
              <button onClick={handleSave}
                className="px-4 py-2 text-white text-sm font-semibold transition-colors hover:opacity-90"
                style={{ backgroundColor: IC.blue }}>
                {editing ? 'Save Changes' : 'Add Product'}
              </button>
            </div>
          </div>
        </div>
      )}

      <p className="text-[10px] font-mono text-zinc-400 text-center">All product data is fictional demo data.</p>
    </div>
  );
}

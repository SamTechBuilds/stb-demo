import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import { useStore } from '@/demos/auto-parts/hooks/useStore';
import { Button, Badge, Input, Modal } from '@/shared/ui';
import { formatCurrency } from '@/shared/utils/format';
import { useToast } from '@/shared/hooks/useToast';
import { CATEGORIES } from '@/demos/auto-parts/data';
import type { Product } from '../../types';

export function ProductsAdminPage() {
  const { products, updateProduct, deleteProduct, addProduct } = useStore();
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Product | null>(null);
  const [adding, setAdding] = useState(false);

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.partNumber.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="text-lg font-bold text-navy-900">Products ({products.length})</h2>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-2 rounded-lg border border-navy-300 text-sm w-56 focus:outline-none focus:ring-2 focus:ring-accent-500/40"
            />
          </div>
          <Button onClick={() => setAdding(true)}><Plus className="w-4 h-4" /> Add Product</Button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-navy-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-navy-50 text-navy-600">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Product</th>
                <th className="text-left px-4 py-3 font-medium hidden md:table-cell">Part #</th>
                <th className="text-left px-4 py-3 font-medium hidden lg:table-cell">Category</th>
                <th className="text-right px-4 py-3 font-medium">Price</th>
                <th className="text-right px-4 py-3 font-medium">Stock</th>
                <th className="text-right px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100">
              {filtered.map((product) => (
                <motion.tr key={product.id} layout className="hover:bg-navy-50/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-navy-100 overflow-hidden shrink-0">
                        <img src={product.images[0]} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-medium text-navy-900 line-clamp-1">{product.name}</p>
                        <p className="text-xs text-navy-400">{product.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-navy-500 hidden md:table-cell">
                    {product.partNumber}
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <Badge>{product.category}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right font-medium text-navy-900">
                    {formatCurrency(product.price)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Badge variant={product.stock < 10 ? 'danger' : product.stock < 20 ? 'warning' : 'success'}>
                      {product.stock}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1">
                      <button
                        onClick={() => setEditing(product)}
                        className="p-1.5 rounded text-navy-400 hover:text-accent-600 hover:bg-accent-50 transition-colors"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          deleteProduct(product.id);
                          toast(`${product.name} deleted`, 'info');
                        }}
                        className="p-1.5 rounded text-navy-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <p className="text-center py-8 text-navy-400">No products found.</p>
        )}
      </div>

      {/* Edit modal */}
      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit Product" size="lg">
        {editing && (
          <ProductForm
            product={editing}
            onSave={(patch) => {
              updateProduct(editing.id, patch);
              toast('Product updated', 'success');
              setEditing(null);
            }}
            onCancel={() => setEditing(null)}
          />
        )}
      </Modal>

      {/* Add modal */}
      <Modal open={adding} onClose={() => setAdding(false)} title="Add Product" size="lg">
        <ProductForm
          onSave={(data) => {
            addProduct(data as Omit<Product, 'id' | 'createdAt'>);
            toast('Product added', 'success');
            setAdding(false);
          }}
          onCancel={() => setAdding(false)}
        />
      </Modal>
    </div>
  );
}

function ProductForm({
  product,
  onSave,
  onCancel,
}: {
  product?: Product;
  onSave: (data: Partial<Product>) => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState(product?.name ?? '');
  const [partNumber, setPartNumber] = useState(product?.partNumber ?? '');
  const [brand, setBrand] = useState(product?.brand ?? '');
  const [category, setCategory] = useState(product?.category ?? 'Engine Parts');
  const [price, setPrice] = useState(product?.price?.toString() ?? '');
  const [mrp, setMrp] = useState(product?.mrp?.toString() ?? '');
  const [stock, setStock] = useState(product?.stock?.toString() ?? '');
  const [description, setDescription] = useState(product?.description ?? '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name,
      slug: name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
      partNumber,
      brand,
      category,
      price: Number(price),
      mrp: Number(mrp) || Number(price),
      stock: Number(stock),
      description,
      images: product?.images ?? ['https://images.unsplash.com/photo-1523559094051-53bac879eb80?auto=format&fit=crop&w=600&q=80'],
      compatibility: product?.compatibility ?? [],
      specifications: product?.specifications ?? {},
      featured: product?.featured ?? false,
      bestSeller: product?.bestSeller ?? false,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Product Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <Input label="Part Number" value={partNumber} onChange={(e) => setPartNumber(e.target.value)} />
        <Input label="Brand" value={brand} onChange={(e) => setBrand(e.target.value)} />
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-navy-700">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-navy-300 px-3 py-2 text-sm"
          >
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
        <Input label="Price (₹)" type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
        <Input label="MRP (₹)" type="number" value={mrp} onChange={(e) => setMrp(e.target.value)} />
        <Input label="Stock" type="number" value={stock} onChange={(e) => setStock(e.target.value)} required />
      </div>
      <div>
        <label className="text-sm font-medium text-navy-700 block mb-1.5">Description</label>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-lg border border-navy-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500/40"
        />
      </div>
      <div className="flex gap-3 justify-end">
        <Button variant="outline" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit">{product ? 'Save Changes' : 'Add Product'}</Button>
      </div>
    </form>
  );
}

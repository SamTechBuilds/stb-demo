import { useState } from 'react';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import { useStore } from '@/demos/motor-dealer/hooks/useStore';
import { Button, Badge, Input, Modal } from '@/shared/ui';
import { formatCurrency } from '@/shared/utils/format';
import { useToast } from '@/shared/hooks/useToast';
import { CATEGORIES, BRANDS } from '@/demos/motor-dealer/data';
import type { Vehicle, VehicleStatus } from '@/demos/motor-dealer/types';

const STATUS_VARIANT: Record<VehicleStatus, 'success' | 'warning' | 'danger'> = {
  available: 'success', reserved: 'warning', sold: 'danger',
};

export function InventoryAdminPage() {
  const { vehicles, updateVehicle, updateVehicleStatus, deleteVehicle, addVehicle } = useStore();
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Vehicle | null>(null);
  const [adding, setAdding] = useState(false);

  const filtered = vehicles.filter(
    (v) => v.name.toLowerCase().includes(search.toLowerCase()) || v.brand.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="text-lg font-bold text-navy-900">Inventory ({vehicles.length})</h2>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
            <input
              type="text" placeholder="Search vehicles..." aria-label="Search vehicles" value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-2 rounded-lg border border-navy-300 text-sm w-56 focus:outline-none focus:ring-2 focus:ring-red-500/30"
            />
          </div>
          <Button onClick={() => setAdding(true)}><Plus className="w-4 h-4" /> Add Vehicle</Button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-navy-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-navy-50 text-navy-600">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Vehicle</th>
                <th className="text-left px-4 py-3 font-medium hidden lg:table-cell">Category</th>
                <th className="text-right px-4 py-3 font-medium">Price</th>
                <th className="text-left px-4 py-3 font-medium">Status</th>
                <th className="text-right px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100">
              {filtered.map((v) => (
                <tr key={v.id} className="hover:bg-navy-50/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-navy-100 overflow-hidden shrink-0">
                        <img src={v.images[0]} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-medium text-navy-900 line-clamp-1">{v.name}</p>
                        <p className="text-xs text-navy-400">{v.brand} · {v.year} · {v.condition}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell"><Badge>{v.category}</Badge></td>
                  <td className="px-4 py-3 text-right font-medium text-navy-900">{formatCurrency(v.price)}</td>
                  <td className="px-4 py-3">
                    <select
                      value={v.status}
                      onChange={(e) => updateVehicleStatus(v.id, e.target.value as VehicleStatus)}
                      className="text-xs rounded-full px-2 py-1 border-none bg-transparent focus:outline-none"
                    >
                      <option value="available">Available</option>
                      <option value="reserved">Reserved</option>
                      <option value="sold">Sold</option>
                    </select>
                    <Badge variant={STATUS_VARIANT[v.status]} className="ml-1">{v.status}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1">
                      <button onClick={() => setEditing(v)} className="p-1.5 rounded text-navy-400 hover:text-red-600 hover:bg-red-50 transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => { deleteVehicle(v.id); toast(`${v.name} removed`, 'info'); }}
                        className="p-1.5 rounded text-navy-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <p className="text-center py-8 text-navy-400">No vehicles found.</p>}
      </div>

      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit Vehicle" size="lg">
        {editing && (
          <VehicleForm
            vehicle={editing}
            onSave={(patch) => { updateVehicle(editing.id, patch); toast('Vehicle updated', 'success'); setEditing(null); }}
            onCancel={() => setEditing(null)}
          />
        )}
      </Modal>

      <Modal open={adding} onClose={() => setAdding(false)} title="Add Vehicle" size="lg">
        <VehicleForm
          onSave={(data) => { addVehicle(data as Omit<Vehicle, 'id' | 'createdAt'>); toast('Vehicle added', 'success'); setAdding(false); }}
          onCancel={() => setAdding(false)}
        />
      </Modal>
    </div>
  );
}

function VehicleForm({
  vehicle, onSave, onCancel,
}: { vehicle?: Vehicle; onSave: (data: Partial<Vehicle>) => void; onCancel: () => void }) {
  const [name, setName] = useState(vehicle?.name ?? '');
  const [brand, setBrand] = useState(vehicle?.brand ?? BRANDS[0]);
  const [kind, setKind] = useState(vehicle?.kind ?? 'motorcycle');
  const [category, setCategory] = useState(vehicle?.category ?? CATEGORIES[0]);
  const [condition, setCondition] = useState(vehicle?.condition ?? 'new');
  const [year, setYear] = useState(vehicle?.year?.toString() ?? new Date().getFullYear().toString());
  const [price, setPrice] = useState(vehicle?.price?.toString() ?? '');
  const [color, setColor] = useState(vehicle?.color ?? '');
  const [description, setDescription] = useState(vehicle?.description ?? '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name, brand, kind, category, condition, color, description,
      slug: name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
      year: Number(year),
      price: Number(price),
      images: vehicle?.images ?? ['https://images.unsplash.com/photo-1780282828306-93fe1d66a099?auto=format&fit=crop&w=900&q=80'],
      specifications: vehicle?.specifications ?? {},
      features: vehicle?.features ?? [],
      status: vehicle?.status ?? 'available',
      featured: vehicle?.featured ?? false,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Vehicle Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <div className="flex flex-col gap-1.5">
          <label htmlFor="veh-brand" className="text-sm font-medium text-navy-700">Brand</label>
          <select id="veh-brand" value={brand} onChange={(e) => setBrand(e.target.value)} className="rounded-lg border border-navy-300 px-3 py-2 text-sm">
            {BRANDS.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="veh-kind" className="text-sm font-medium text-navy-700">Type</label>
          <select id="veh-kind" value={kind} onChange={(e) => setKind(e.target.value as 'motorcycle' | 'car')} className="rounded-lg border border-navy-300 px-3 py-2 text-sm">
            <option value="motorcycle">Motorcycle</option>
            <option value="car">Car</option>
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="veh-category" className="text-sm font-medium text-navy-700">Category</label>
          <select id="veh-category" value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-lg border border-navy-300 px-3 py-2 text-sm">
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="veh-condition" className="text-sm font-medium text-navy-700">Condition</label>
          <select id="veh-condition" value={condition} onChange={(e) => setCondition(e.target.value as 'new' | 'used')} className="rounded-lg border border-navy-300 px-3 py-2 text-sm">
            <option value="new">New</option>
            <option value="used">Used</option>
          </select>
        </div>
        <Input label="Year" type="number" value={year} onChange={(e) => setYear(e.target.value)} required />
        <Input label="Price (₹)" type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
        <Input label="Colour" value={color} onChange={(e) => setColor(e.target.value)} />
      </div>
      <div>
        <label htmlFor="veh-description" className="text-sm font-medium text-navy-700 block mb-1.5">Description</label>
        <textarea id="veh-description" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full rounded-lg border border-navy-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/30" />
      </div>
      <div className="flex gap-3 justify-end">
        <Button variant="outline" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit">{vehicle ? 'Save Changes' : 'Add Vehicle'}</Button>
      </div>
    </form>
  );
}

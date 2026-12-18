import { useState } from 'react';
import { Search } from 'lucide-react';
import { useStore } from '@/demos/auto-parts/hooks/useStore';
import { Badge, Modal, Button } from '@/shared/ui';
import { formatCurrency, formatDate } from '@/shared/utils/format';
import { useToast } from '@/shared/hooks/useToast';
import type { OrderStatus } from '../../types';

const statuses: OrderStatus[] = ['placed', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

const statusVariant: Record<OrderStatus, 'info' | 'warning' | 'success' | 'danger' | 'default'> = {
  placed: 'info', confirmed: 'info', processing: 'warning',
  shipped: 'warning', delivered: 'success', cancelled: 'danger',
};

export function OrdersAdminPage() {
  const { orders, updateOrderStatus } = useStore();
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [detail, setDetail] = useState<string | null>(null);

  const filtered = orders.filter((o) => {
    const matchSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const detailOrder = detail ? orders.find((o) => o.id === detail) : null;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="text-lg font-bold text-navy-900">Orders ({orders.length})</h2>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
            <input
              type="text"
              placeholder="Search orders..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-2 rounded-lg border border-navy-300 text-sm w-48 focus:outline-none focus:ring-2 focus:ring-accent-500/40"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-navy-300 px-3 py-2 text-sm"
          >
            <option value="all">All Statuses</option>
            {statuses.map((s) => (
              <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-navy-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-navy-50 text-navy-600">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Order ID</th>
                <th className="text-left px-4 py-3 font-medium">Customer</th>
                <th className="text-left px-4 py-3 font-medium hidden md:table-cell">Date</th>
                <th className="text-right px-4 py-3 font-medium">Total</th>
                <th className="text-left px-4 py-3 font-medium">Status</th>
                <th className="text-right px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100">
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-navy-50/50">
                  <td className="px-4 py-3 font-mono font-medium text-navy-900">{order.id}</td>
                  <td className="px-4 py-3">
                    <p className="text-navy-900">{order.customerName}</p>
                    <p className="text-xs text-navy-400">{order.customerEmail}</p>
                  </td>
                  <td className="px-4 py-3 text-navy-500 hidden md:table-cell">{formatDate(order.createdAt)}</td>
                  <td className="px-4 py-3 text-right font-bold text-navy-900">{formatCurrency(order.total)}</td>
                  <td className="px-4 py-3">
                    <Badge variant={statusVariant[order.status]}>
                      {order.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-2">
                      <button
                        onClick={() => setDetail(order.id)}
                        className="text-xs text-accent-600 hover:text-accent-700 font-medium"
                      >
                        View
                      </button>
                      {order.status !== 'delivered' && order.status !== 'cancelled' && (
                        <select
                          value=""
                          onChange={(e) => {
                            if (e.target.value) {
                              updateOrderStatus(order.id, e.target.value as OrderStatus);
                              toast(`Order ${order.id} updated to ${e.target.value}`, 'success');
                            }
                          }}
                          className="text-xs border border-navy-300 rounded px-1 py-0.5"
                        >
                          <option value="">Update</option>
                          {statuses
                            .filter((s) => s !== order.status)
                            .map((s) => (
                              <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                            ))}
                        </select>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <p className="text-center py-8 text-navy-400">No orders found.</p>
        )}
      </div>

      {/* Detail modal */}
      <Modal open={!!detailOrder} onClose={() => setDetail(null)} title={`Order ${detailOrder?.id ?? ''}`} size="lg">
        {detailOrder && (
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-navy-400">Customer</p><p className="font-medium text-navy-900">{detailOrder.customerName}</p></div>
              <div><p className="text-navy-400">Email</p><p className="font-medium text-navy-900">{detailOrder.customerEmail}</p></div>
              <div><p className="text-navy-400">Address</p><p className="font-medium text-navy-900">{detailOrder.shippingAddress}</p></div>
              <div><p className="text-navy-400">Payment</p><p className="font-medium text-navy-900">{detailOrder.paymentMethod}</p></div>
            </div>
            <div className="border-t border-navy-100 pt-3">
              <p className="font-semibold text-navy-900 mb-2">Items</p>
              {detailOrder.items.map((item) => (
                <div key={item.productId} className="flex justify-between py-1 text-navy-600">
                  <span>{item.name} x{item.quantity}</span>
                  <span>{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
              <div className="flex justify-between pt-2 mt-2 border-t border-navy-100 font-bold text-navy-900">
                <span>Total</span><span>{formatCurrency(detailOrder.total)}</span>
              </div>
            </div>
            <div className="border-t border-navy-100 pt-3">
              <p className="font-semibold text-navy-900 mb-2">Timeline</p>
              {detailOrder.timeline.map((entry, i) => (
                <div key={i} className="flex justify-between py-1 text-navy-600">
                  <span>{entry.note}</span>
                  <span className="text-xs text-navy-400">{formatDate(entry.timestamp)}</span>
                </div>
              ))}
            </div>
            <Button variant="outline" onClick={() => setDetail(null)} className="mt-2">Close</Button>
          </div>
        )}
      </Modal>
    </div>
  );
}

import { useState } from 'react';
import { Search, Mail, MapPin } from 'lucide-react';
import { useStore } from '@/demos/auto-parts/hooks/useStore';
import { Badge, Modal, Button } from '@/shared/ui';
import { formatCurrency, formatDate } from '@/shared/utils/format';

export function CustomersAdminPage() {
  const { customers, orders } = useStore();
  const [search, setSearch] = useState('');
  const [detail, setDetail] = useState<string | null>(null);

  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  );

  const detailCustomer = detail ? customers.find((c) => c.id === detail) : null;
  const customerOrders = detailCustomer
    ? orders.filter((o) => o.customerId === detailCustomer.id)
    : [];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="text-lg font-bold text-navy-900">Customers ({customers.length})</h2>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
          <input
            type="text"
            placeholder="Search customers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 pr-3 py-2 rounded-lg border border-navy-300 text-sm w-56 focus:outline-none focus:ring-2 focus:ring-accent-500/40"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((customer) => {
          const custOrders = orders.filter((o) => o.customerId === customer.id);
          const totalSpent = custOrders.reduce((sum, o) => sum + o.total, 0);
          return (
            <button
              key={customer.id}
              onClick={() => setDetail(customer.id)}
              className="bg-white rounded-xl border border-navy-200 p-4 text-left hover:border-accent-300 hover:shadow-sm transition-all"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-navy-100 flex items-center justify-center text-sm font-bold text-navy-600 shrink-0">
                  {customer.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-navy-900 truncate">{customer.name}</p>
                  <p className="text-xs text-navy-400 flex items-center gap-1 mt-0.5">
                    <Mail className="w-3 h-3" /> {customer.email}
                  </p>
                  <p className="text-xs text-navy-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3" /> {customer.city}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 mt-3 pt-3 border-t border-navy-100 text-xs">
                <span className="text-navy-500">{custOrders.length} order{custOrders.length !== 1 ? 's' : ''}</span>
                <span className="text-navy-900 font-semibold">{formatCurrency(totalSpent)} spent</span>
                <Badge variant={custOrders.length >= 3 ? 'success' : custOrders.length >= 1 ? 'info' : 'default'}>
                  {custOrders.length >= 3 ? 'Loyal' : custOrders.length >= 1 ? 'Active' : 'New'}
                </Badge>
              </div>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="text-center py-12 text-navy-400">No customers found.</p>
      )}

      {/* Detail modal */}
      <Modal open={!!detailCustomer} onClose={() => setDetail(null)} title="Customer Details" size="lg">
        {detailCustomer && (
          <div className="space-y-4 text-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-navy-100 flex items-center justify-center text-lg font-bold text-navy-600">
                {detailCustomer.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
              </div>
              <div>
                <p className="font-bold text-navy-900 text-base">{detailCustomer.name}</p>
                <p className="text-navy-400">{detailCustomer.email}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><p className="text-navy-400">Phone</p><p className="font-medium text-navy-900">{detailCustomer.phone}</p></div>
              <div><p className="text-navy-400">City</p><p className="font-medium text-navy-900">{detailCustomer.city}</p></div>
              <div className="col-span-2"><p className="text-navy-400">Address</p><p className="font-medium text-navy-900">{detailCustomer.address}</p></div>
              <div><p className="text-navy-400">Member Since</p><p className="font-medium text-navy-900">{formatDate(detailCustomer.createdAt)}</p></div>
            </div>
            {customerOrders.length > 0 && (
              <div className="border-t border-navy-100 pt-3">
                <p className="font-semibold text-navy-900 mb-2">Order History</p>
                {customerOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between py-2 border-b border-navy-50 last:border-0">
                    <div>
                      <p className="font-mono text-navy-900">{order.id}</p>
                      <p className="text-xs text-navy-400">{formatDate(order.createdAt)}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-navy-900">{formatCurrency(order.total)}</p>
                      <Badge variant={order.status === 'delivered' ? 'success' : order.status === 'cancelled' ? 'danger' : 'info'}>
                        {order.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <Button variant="outline" onClick={() => setDetail(null)}>Close</Button>
          </div>
        )}
      </Modal>
    </div>
  );
}

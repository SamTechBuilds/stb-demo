import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Package, CheckCircle2, Truck, Clock, AlertTriangle } from 'lucide-react';
import { useStore } from '@/demos/auto-parts/hooks/useStore';
import { Button, Input, Badge } from '@/shared/ui';
import { formatCurrency, formatDate } from '@/shared/utils/format';
import type { OrderStatus } from '../../types';

const statusIcons: Record<OrderStatus, React.ElementType> = {
  placed: Clock, confirmed: CheckCircle2, processing: Package,
  shipped: Truck, delivered: CheckCircle2, cancelled: AlertTriangle,
};

const statusColors: Record<OrderStatus, 'info' | 'warning' | 'success' | 'danger' | 'default'> = {
  placed: 'info', confirmed: 'info', processing: 'warning',
  shipped: 'warning', delivered: 'success', cancelled: 'danger',
};

export function OrderTrackPage() {
  const { orders } = useStore();
  const [params] = useSearchParams();
  const prefill = params.get('order') ?? '';
  const [query, setQuery] = useState(prefill);
  const [searched, setSearched] = useState(Boolean(prefill));

  useEffect(() => {
    if (prefill) {
      setQuery(prefill);
      setSearched(true);
    }
  }, [prefill]);

  const found = searched
    ? orders.filter(
        (o) =>
          o.id.toLowerCase().includes(query.toLowerCase()) ||
          o.customerEmail.toLowerCase().includes(query.toLowerCase()),
      )
    : null;

  return (
    <div className="container-app py-8 max-w-2xl mx-auto">
      <h1 className="font-display text-2xl md:text-3xl font-bold text-navy-900 mb-2 text-center">
        Track Your Order
      </h1>
      <p className="text-navy-500 text-sm text-center mb-8">
        Enter your order ID or email to find your order. (Demo data only.)
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSearched(true);
        }}
        className="flex gap-3 mb-8"
      >
        <Input
          placeholder="Order ID (e.g. ORD-1001) or email"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setSearched(false); }}
          className="flex-1"
        />
        <Button type="submit" disabled={!query.trim()}>
          <Search className="w-4 h-4" /> Track
        </Button>
      </form>

      {found !== null && found.length === 0 && (
        <div className="text-center py-8 text-navy-500">
          <Package className="w-12 h-12 mx-auto mb-3 text-navy-300" />
          <p className="mb-1">No orders found for "{query}"</p>
          <p className="text-xs">Try one of the demo order IDs: ORD-1001 through ORD-1006</p>
        </div>
      )}

      {found?.map((order) => (
        <motion.div
          key={order.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl border border-navy-200 p-5 mb-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <p className="font-mono font-bold text-navy-900">{order.id}</p>
              <p className="text-xs text-navy-400">{formatDate(order.createdAt)}</p>
            </div>
            <Badge variant={statusColors[order.status]}>
              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </Badge>
          </div>

          {/* Timeline */}
          <div className="mb-4">
            <div className="space-y-3">
              {order.timeline.map((entry, i) => {
                const Icon = statusIcons[entry.status] ?? Clock;
                const isLast = i === order.timeline.length - 1;
                return (
                  <div key={i} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center ${
                        isLast ? 'bg-accent-100 text-accent-600' : 'bg-navy-100 text-navy-400'
                      }`}>
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      {i < order.timeline.length - 1 && (
                        <div className="w-px h-full bg-navy-200 my-1" />
                      )}
                    </div>
                    <div className="pb-3">
                      <p className={`text-sm font-medium ${isLast ? 'text-navy-900' : 'text-navy-600'}`}>
                        {entry.note}
                      </p>
                      <p className="text-xs text-navy-400">{formatDate(entry.timestamp)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Items summary */}
          <div className="border-t border-navy-100 pt-3">
            <p className="text-xs text-navy-500 mb-2">{order.items.length} items</p>
            <div className="text-sm text-navy-600 space-y-1">
              {order.items.map((item) => (
                <div key={item.productId} className="flex justify-between">
                  <span>{item.name} x{item.quantity}</span>
                  <span>{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 pt-2 border-t border-navy-100 font-bold text-sm text-navy-900">
              <span>Total</span>
              <span>{formatCurrency(order.total)}</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

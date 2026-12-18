import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Package, Heart, MapPin, LogOut, AlertTriangle } from 'lucide-react';
import { useStore } from '@/demos/auto-parts/hooks/useStore';
import { formatCurrency, formatDate } from '@/shared/utils/format';
import { storageGet, storageSet } from '@/shared/utils/storage';

const SESSION_KEY = 'ap.demoSession';

const STATUS_STYLES: Record<string, string> = {
  placed: 'bg-navy-100 text-navy-700',
  confirmed: 'bg-blue-50 text-blue-700',
  processing: 'bg-amber-50 text-amber-700',
  shipped: 'bg-purple-50 text-purple-700',
  delivered: 'bg-emerald-50 text-emerald-700',
  cancelled: 'bg-red-50 text-red-700',
};

export function AccountPage() {
  const { orders, products, wishlist } = useStore();
  const [session, setSession] = useState(() => storageGet<{ name: string; email: string } | null>(SESSION_KEY) ?? null);
  const [form, setForm] = useState({ name: '', email: '' });

  const myOrders = session
    ? orders.filter((o) => o.customerEmail.toLowerCase() === session.email.toLowerCase())
    : [];
  const wishlistItems = products.filter((p) => wishlist.includes(p.id));

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    const next = { name: form.name.trim(), email: form.email.trim() };
    storageSet(SESSION_KEY, next);
    setSession(next);
  };

  const handleLogout = () => {
    storageSet(SESSION_KEY, null);
    setSession(null);
  };

  if (!session) {
    return (
      <div className="container-app py-16">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-sm mx-auto bg-white rounded-xl border border-navy-200 p-6"
        >
          <div className="w-12 h-12 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center mx-auto mb-4">
            <User className="w-6 h-6" />
          </div>
          <h1 className="font-display text-xl font-bold text-navy-900 text-center mb-1">
            Sign In to Your Account
          </h1>
          <p className="text-xs text-navy-500 text-center mb-6">
            Demo account — enter any name and email to simulate signing in.
          </p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-navy-700 block mb-1.5">Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="w-full rounded-lg border border-navy-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500/40 focus:border-accent-500"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-navy-700 block mb-1.5">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-navy-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500/40 focus:border-accent-500"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full px-4 py-2.5 rounded-lg bg-accent-500 text-white text-sm font-semibold hover:bg-accent-600 transition-colors"
            >
              Sign In
            </button>
          </form>
          <p className="mt-4 text-[11px] text-navy-400 flex items-start gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            This is a demo — no password or real authentication is used. To see orders tied to this
            account, use the same email you entered at checkout.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container-app py-8">
      <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-accent-100 text-accent-700 flex items-center justify-center font-bold">
            {session.name.slice(0, 1).toUpperCase()}
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-navy-900">{session.name}</h1>
            <p className="text-sm text-navy-500">{session.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm text-navy-500 hover:text-navy-900 px-3 py-2 rounded-lg hover:bg-navy-50 transition-colors"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order history */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <Package className="w-4 h-4 text-navy-400" />
            <h2 className="font-semibold text-navy-900">Order History</h2>
          </div>
          {myOrders.length === 0 ? (
            <div className="bg-white rounded-xl border border-navy-200 p-8 text-center text-sm text-navy-500">
              No orders found for this email yet.{' '}
              <Link to="/auto-parts/catalogue" className="text-accent-600 font-medium">
                Start shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {myOrders.map((order) => (
                <Link
                  key={order.id}
                  to={`/auto-parts/track?order=${order.id}`}
                  className="block bg-white rounded-xl border border-navy-200 p-4 hover:border-accent-300 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                    <span className="font-mono text-sm font-semibold text-navy-900">{order.id}</span>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize ${STATUS_STYLES[order.status] ?? 'bg-navy-100 text-navy-700'}`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-xs text-navy-400 mb-1">
                    {formatDate(order.createdAt)} · {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                  </p>
                  <p className="text-sm font-semibold text-navy-900">{formatCurrency(order.total)}</p>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Saved info + wishlist summary */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-navy-200 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Heart className="w-4 h-4 text-navy-400" />
              <h3 className="font-semibold text-navy-900 text-sm">Wishlist</h3>
            </div>
            <p className="text-sm text-navy-500 mb-3">
              {wishlistItems.length} saved product{wishlistItems.length !== 1 ? 's' : ''}
            </p>
            <Link to="/auto-parts/wishlist" className="text-sm text-accent-600 font-medium">
              View Wishlist →
            </Link>
          </div>
          <div className="bg-white rounded-xl border border-navy-200 p-5">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-4 h-4 text-navy-400" />
              <h3 className="font-semibold text-navy-900 text-sm">Saved Address</h3>
            </div>
            <p className="text-sm text-navy-500">
              No saved address yet — add one at checkout to see it here (demo only).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

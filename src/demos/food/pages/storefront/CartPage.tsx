import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useStore } from '@/demos/food/hooks/useStore';
import { FO } from '@/demos/food/layouts/StorefrontLayout';
import { Input } from '@/shared/ui/Input';
import { formatCurrency } from '@/shared/utils/format';

export function CartPage() {
  const { cart, updateCartQty, removeFromCart, placeOrder } = useStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({ customerName: '', customerPhone: '', customerEmail: '', address: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const deliveryFee = cart.length > 0 ? 40 : 0;

  function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!form.customerName.trim()) next.customerName = 'Name is required';
    if (!/^\S+@\S+\.\S+$/.test(form.customerEmail)) next.customerEmail = 'Valid email required';
    if (!form.customerPhone.trim()) next.customerPhone = 'Phone is required';
    if (!form.address.trim()) next.address = 'Delivery address is required';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    const order = placeOrder(form);
    navigate(`/food/track?ref=${order.reference}`);
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <p className="text-lg font-semibold mb-4">Your cart is empty.</p>
        <Link to="/food/restaurants" className="px-6 py-3 rounded-full text-white font-bold inline-block" style={{ backgroundColor: FO.red }}>Browse Restaurants</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 grid md:grid-cols-5 gap-10">
      <div className="md:col-span-3 space-y-4">
        <h1 className="text-2xl font-extrabold mb-4">Your Cart</h1>
        {cart.map((item) => (
          <div key={item.menuItemId} className="flex items-center justify-between p-4 rounded-2xl border bg-white" style={{ borderColor: FO.line }}>
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm opacity-60">{formatCurrency(item.price)}</p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => updateCartQty(item.menuItemId, Math.max(1, item.quantity - 1))} className="w-7 h-7 rounded-full border flex items-center justify-center" style={{ borderColor: FO.line }}><Minus className="w-3.5 h-3.5" /></button>
              <span className="w-5 text-center font-semibold">{item.quantity}</span>
              <button onClick={() => updateCartQty(item.menuItemId, item.quantity + 1)} className="w-7 h-7 rounded-full border flex items-center justify-center" style={{ borderColor: FO.line }}><Plus className="w-3.5 h-3.5" /></button>
              <button onClick={() => removeFromCart(item.menuItemId)} className="text-red-500 ml-2"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>

      <div className="md:col-span-2">
        <div className="p-5 rounded-2xl border bg-white mb-6" style={{ borderColor: FO.line }}>
          <div className="flex justify-between text-sm mb-1"><span className="opacity-60">Subtotal</span><span>{formatCurrency(total)}</span></div>
          <div className="flex justify-between text-sm mb-3"><span className="opacity-60">Delivery fee</span><span>{formatCurrency(deliveryFee)}</span></div>
          <div className="flex justify-between font-bold text-lg pt-3 border-t" style={{ borderColor: FO.line }}><span>Total</span><span>{formatCurrency(total + deliveryFee)}</span></div>
        </div>

        <form onSubmit={handleCheckout} className="space-y-4">
          <h2 className="font-bold">Delivery details</h2>
          <Input label="Full Name" value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} error={errors.customerName} />
          <Input label="Email" type="email" value={form.customerEmail} onChange={(e) => setForm({ ...form, customerEmail: e.target.value })} error={errors.customerEmail} />
          <Input label="Phone" value={form.customerPhone} onChange={(e) => setForm({ ...form, customerPhone: e.target.value })} error={errors.customerPhone} />
          <Input label="Delivery Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} error={errors.address} />
          <button type="submit" className="w-full py-3.5 rounded-full text-white font-bold" style={{ backgroundColor: FO.red }}>Place Order — {formatCurrency(total + deliveryFee)}</button>
        </form>
      </div>
    </div>
  );
}

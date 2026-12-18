import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Check, ShoppingBag } from 'lucide-react';
import { useStore } from '@/demos/retail/hooks/useStore';
import { formatCurrency } from '@/shared/utils/format';
import { Input } from '@/shared/ui';
import { RS, serif } from '@/demos/retail/layouts/StorefrontLayout';

export function CartPage() {
  const { cart, updateCartQty, removeFromCart, placeOrder } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<{ orderNumber: string } | null>(null);

  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  const handleCheckout = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Name is required';
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter a valid email';
    setErrors(next);
    if (Object.keys(next).length) return;
    const order = placeOrder(name, email);
    setConfirmed({ orderNumber: order.orderNumber });
  };

  if (confirmed) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <Check className="w-12 h-12 mx-auto mb-4" style={{ color: RS.accent }} />
        <h1 className="text-3xl mb-2" style={serif}>Order Placed</h1>
        <p className="opacity-60 mb-1">Your order number:</p>
        <p className="font-mono text-lg font-semibold mb-6">{confirmed.orderNumber}</p>
        <p className="text-sm bg-amber-50 border border-amber-200 rounded p-3 mb-6">Demo checkout — no real payment was processed.</p>
        <Link to="/retail/shop" className="underline text-sm">Continue Shopping</Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <ShoppingBag className="w-10 h-10 mx-auto mb-4 opacity-30" />
        <p className="opacity-60 mb-4">Your bag is empty.</p>
        <Link to="/retail/shop" className="inline-block px-6 py-3 text-sm uppercase tracking-wide text-white" style={{ backgroundColor: RS.ink }}>Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl mb-8" style={serif}>Your Bag</h1>
      <div className="space-y-4 mb-8">
        {cart.map((i, idx) => (
          <div key={idx} className="flex items-center justify-between border-b border-stone-100 pb-4">
            <div><p className="font-medium">{i.name}</p><p className="text-xs opacity-50">{i.color} · Size {i.size}</p></div>
            <div className="flex items-center gap-4">
              <input type="number" min={1} value={i.quantity} onChange={(e) => updateCartQty(idx, Math.max(1, Number(e.target.value) || 1))} className="w-16 text-center border border-stone-300 rounded py-1 text-sm" aria-label={`Quantity for ${i.name}`} />
              <p className="w-20 text-right text-sm">{formatCurrency(i.price * i.quantity)}</p>
              <button onClick={() => removeFromCart(idx)}><Trash2 className="w-4 h-4 opacity-50" /></button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-between text-lg font-medium mb-8"><span>Total</span><span>{formatCurrency(total)}</span></div>

      <div className="max-w-sm space-y-4">
        <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} error={errors.name} />
        <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
        <button onClick={handleCheckout} className="w-full py-3 text-sm uppercase tracking-[0.15em] text-white" style={{ backgroundColor: RS.ink }}>Place Order (Demo)</button>
      </div>
    </div>
  );
}

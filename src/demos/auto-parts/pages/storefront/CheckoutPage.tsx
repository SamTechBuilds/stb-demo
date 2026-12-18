import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, Wallet, Smartphone, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useStore } from '@/demos/auto-parts/hooks/useStore';
import { Button, Input } from '@/shared/ui';
import { formatCurrency } from '@/shared/utils/format';
import { useToast } from '@/shared/hooks/useToast';

const paymentMethods = [
  { id: 'card', label: 'DemoPay Card', icon: CreditCard },
  { id: 'upi', label: 'DemoPay UPI', icon: Smartphone },
  { id: 'wallet', label: 'DemoPay Wallet', icon: Wallet },
];

export function CheckoutPage() {
  const { cart, cartTotal, placeOrder } = useStore();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [form, setForm] = useState({
    name: '', email: '', phone: '', address: '', city: '', pin: '',
  });
  const [payment, setPayment] = useState('card');
  const [processing, setProcessing] = useState(false);
  const [placed, setPlaced] = useState<string | null>(null);

  const shipping = cartTotal >= 2000 ? 0 : 99;
  const tax = Math.round(cartTotal * 0.18);
  const grandTotal = cartTotal + shipping + tax;

  if (cart.length === 0 && !placed) {
    return (
      <div className="container-app py-20 text-center">
        <p className="text-navy-500 mb-4">Your cart is empty.</p>
        <Link to="/auto-parts/catalogue"><Button>Browse Catalogue</Button></Link>
      </div>
    );
  }

  if (placed) {
    return (
      <div className="container-app py-20 text-center max-w-md mx-auto">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
          <h2 className="font-display text-2xl font-bold text-navy-900 mb-2">Order Placed!</h2>
          <p className="text-navy-500 mb-1">Order ID: <span className="font-mono font-bold">{placed}</span></p>
          <p className="text-xs text-amber-600 bg-amber-50 rounded-lg p-3 my-4">
            <AlertTriangle className="w-4 h-4 inline mr-1" />
            This is a simulated order. No real payment was processed and no products will be shipped.
          </p>
          <div className="flex gap-3 justify-center">
            <Button onClick={() => navigate('/auto-parts/track')}>Track Order</Button>
            <Button variant="outline" onClick={() => navigate('/auto-parts')}>Continue Shopping</Button>
          </div>
        </motion.div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.address || !form.city) {
      toast('Please fill in all required fields', 'error');
      return;
    }
    setProcessing(true);
    setTimeout(() => {
      const order = placeOrder({
        customerName: form.name,
        customerEmail: form.email,
        shippingAddress: `${form.address}, ${form.city} ${form.pin}`,
        paymentMethod: `DemoPay ${payment === 'card' ? 'Card' : payment === 'upi' ? 'UPI' : 'Wallet'}`,
      });
      setProcessing(false);
      if (order) {
        setPlaced(order.id);
        toast('Order placed successfully!', 'success');
      }
    }, 1500);
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [k]: e.target.value });

  return (
    <div className="container-app py-8">
      <h1 className="font-display text-2xl md:text-3xl font-bold text-navy-900 mb-6">Checkout</h1>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-700 mb-6 flex items-start gap-2">
        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
        <span>Payments are simulated. No real money moves. This is a demo application.</span>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Contact */}
            <div className="bg-white rounded-xl border border-navy-200 p-5">
              <h2 className="font-semibold text-navy-900 mb-4">Contact Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Full Name *" value={form.name} onChange={set('name')} placeholder="Rahul Sharma" />
                <Input label="Email *" type="email" value={form.email} onChange={set('email')} placeholder="rahul@demo.store" />
                <Input label="Phone" type="tel" value={form.phone} onChange={set('phone')} placeholder="+91 98765 43210" />
              </div>
            </div>

            {/* Address */}
            <div className="bg-white rounded-xl border border-navy-200 p-5">
              <h2 className="font-semibold text-navy-900 mb-4">Shipping Address</h2>
              <div className="space-y-4">
                <Input label="Address *" value={form.address} onChange={set('address')} placeholder="12 MG Road" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="City *" value={form.city} onChange={set('city')} placeholder="Bengaluru" />
                  <Input label="PIN Code" value={form.pin} onChange={set('pin')} placeholder="560001" />
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-white rounded-xl border border-navy-200 p-5">
              <h2 className="font-semibold text-navy-900 mb-4">Payment Method (Simulated)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {paymentMethods.map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPayment(pm.id)}
                    className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-colors ${
                      payment === pm.id
                        ? 'border-accent-500 bg-accent-50'
                        : 'border-navy-200 hover:border-navy-300'
                    }`}
                  >
                    <pm.icon className={`w-5 h-5 ${payment === pm.id ? 'text-accent-600' : 'text-navy-400'}`} />
                    <span className={`text-sm font-medium ${payment === pm.id ? 'text-accent-700' : 'text-navy-600'}`}>
                      {pm.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-white rounded-xl border border-navy-200 p-5 h-fit sticky top-20">
            <h2 className="font-semibold text-navy-900 mb-4">Order Summary</h2>
            <div className="space-y-2 text-sm mb-4">
              {cart.map((item) => (
                <div key={item.productId} className="flex justify-between text-navy-600">
                  <span className="truncate pr-2">{item.name} x{item.quantity}</span>
                  <span className="shrink-0">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-navy-200 pt-3 space-y-2 text-sm">
              <div className="flex justify-between text-navy-600">
                <span>Subtotal</span><span>{formatCurrency(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-navy-600">
                <span>Shipping</span><span>{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
              </div>
              <div className="flex justify-between text-navy-600">
                <span>Tax (18%)</span><span>{formatCurrency(tax)}</span>
              </div>
              <div className="border-t border-navy-200 pt-3 flex justify-between text-navy-900 font-bold text-base">
                <span>Total</span><span>{formatCurrency(grandTotal)}</span>
              </div>
            </div>
            <Button type="submit" className="w-full mt-4" size="lg" disabled={processing}>
              {processing ? 'Processing...' : `Pay ${formatCurrency(grandTotal)}`}
            </Button>
            <p className="text-[10px] text-center text-navy-400 mt-2">
              Simulated payment — no real charges
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}

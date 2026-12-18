import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, CheckCircle2, ShoppingCart } from 'lucide-react';
import { useStore } from '@/demos/wholesale/hooks/useStore';
import { formatCurrency } from '@/shared/utils/format';
import { Button } from '@/shared/ui';
import { mono } from '@/demos/wholesale/layouts/StorefrontLayout';

export function CartPage() {
  const { cart, updateCartQty, removeFromCart, placeOrder, accounts } = useStore();
  const [accountId, setAccountId] = useState(accounts[0]?.id ?? '');
  const [poNumber, setPoNumber] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<{ orderNumber: string } | null>(null);

  const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.quantity, 0);

  const handlePlaceOrder = () => {
    if (!accountId) { setError('Select an account'); return; }
    if (!poNumber.trim()) { setError('Enter a PO number'); return; }
    const account = accounts.find((a) => a.id === accountId);
    const order = placeOrder({ accountId, companyName: account?.companyName ?? '', poNumber, items: cart });
    setConfirmed({ orderNumber: order.orderNumber });
  };

  if (confirmed) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Order Submitted</h1>
        <p className="text-slate-500 mb-1">Your order number:</p>
        <p className="text-xl font-bold mb-6" style={mono}>{confirmed.orderNumber}</p>
        <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded p-3 mb-6">Demo only — no real purchase order has been placed.</p>
        <Link to="/wholesale/catalogue" className="text-blue-600 text-sm font-medium">Continue Browsing</Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <ShoppingCart className="w-12 h-12 text-slate-300 mx-auto mb-4" />
        <p className="text-slate-500 mb-4">Your bulk order is empty.</p>
        <Link to="/wholesale/catalogue" className="inline-block px-5 py-2.5 rounded text-sm font-semibold text-white bg-blue-600">Browse Catalogue</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Bulk Order Builder</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 border border-slate-200 rounded overflow-hidden bg-white">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase"><tr><th className="text-left px-4 py-3">Item</th><th className="text-right px-4 py-3">Qty</th><th className="text-right px-4 py-3">Unit</th><th className="text-right px-4 py-3">Total</th><th></th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {cart.map((i) => (
                <tr key={i.productId}>
                  <td className="px-4 py-3"><p className="font-medium text-slate-800">{i.name}</p><p className="text-xs text-slate-400" style={mono}>{i.sku}</p></td>
                  <td className="px-4 py-3 text-right">
                    <input type="number" min={1} value={i.quantity} onChange={(e) => updateCartQty(i.productId, Math.max(1, Number(e.target.value) || 1))} className="w-20 text-right px-2 py-1 border border-slate-300 rounded text-sm" aria-label={`Quantity for ${i.name}`} />
                  </td>
                  <td className="px-4 py-3 text-right text-slate-600">{formatCurrency(i.unitPrice)}</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-900">{formatCurrency(i.unitPrice * i.quantity)}</td>
                  <td className="px-4 py-3 text-right"><button onClick={() => removeFromCart(i.productId)} className="text-slate-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border border-slate-200 rounded bg-white p-5 h-fit">
          <h2 className="font-semibold text-slate-900 mb-4">Order Summary</h2>
          <div className="flex justify-between text-sm mb-4"><span className="text-slate-500">Subtotal</span><span className="font-semibold">{formatCurrency(subtotal)}</span></div>

          <label htmlFor="ws-account" className="block text-xs text-slate-500 mb-1">Account</label>
          <select id="ws-account" value={accountId} onChange={(e) => { setAccountId(e.target.value); setError(''); }} className="w-full px-3 py-2 rounded border border-slate-300 text-sm mb-3 focus:outline-none focus:border-blue-500">
            {accounts.map((a) => <option key={a.id} value={a.id}>{a.companyName}</option>)}
          </select>

          <label htmlFor="ws-po" className="block text-xs text-slate-500 mb-1">PO Number</label>
          <input id="ws-po" value={poNumber} onChange={(e) => { setPoNumber(e.target.value); setError(''); }} placeholder="e.g. PO-2026-0145" className="w-full px-3 py-2 rounded border border-slate-300 text-sm mb-1 focus:outline-none focus:border-blue-500" />
          {error && <p className="text-xs text-red-500 mb-2">{error}</p>}

          <Button onClick={handlePlaceOrder} className="w-full mt-3">Submit Purchase Order</Button>
          <p className="text-xs text-slate-400 mt-3">Demo checkout — simulated order only, no payment is processed.</p>
        </div>
      </div>
    </div>
  );
}

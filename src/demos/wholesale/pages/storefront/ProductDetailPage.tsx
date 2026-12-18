import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import { useStore } from '@/demos/wholesale/hooks/useStore';
import { formatCurrency } from '@/shared/utils/format';
import { Button, Badge } from '@/shared/ui';
import { mono } from '@/demos/wholesale/layouts/StorefrontLayout';

const STATUS_BADGE = { 'in-stock': 'success', 'low-stock': 'warning', 'backorder': 'danger' } as const;

export function ProductDetailPage() {
  const { sku } = useParams();
  const { getProduct, addToCart } = useStore();
  const product = sku ? getProduct(sku) : undefined;
  const [qty, setQty] = useState(product?.moq ?? 1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <p className="text-slate-500">Product not found.</p>
        <Link to="/wholesale/catalogue" className="text-blue-600 text-sm font-medium mt-2 inline-block">← Back to Catalogue</Link>
      </div>
    );
  }

  const applicableTier = [...product.tierPricing].reverse().find((t) => qty >= t.minQty) ?? product.tierPricing[0];

  const handleAdd = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Link to="/wholesale/catalogue" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 mb-6"><ArrowLeft className="w-4 h-4" /> Back to Catalogue</Link>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="aspect-square rounded border border-slate-200 overflow-hidden bg-slate-50">
          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div>
          <p className="text-xs text-slate-400 mb-1" style={mono}>{product.sku} · {product.brand}</p>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">{product.name}</h1>
          <Badge variant={STATUS_BADGE[product.status]}>{product.status.replace('-', ' ')}</Badge>
          <p className="text-slate-600 mt-4">{product.description}</p>

          <div className="mt-6 border border-slate-200 rounded overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase"><tr><th className="text-left px-3 py-2">Min. Qty</th><th className="text-right px-3 py-2">Unit Price</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {product.tierPricing.map((t) => (
                  <tr key={t.minQty} className={applicableTier.minQty === t.minQty ? 'bg-blue-50' : ''}>
                    <td className="px-3 py-2">{t.minQty}+ {product.unit}s</td>
                    <td className="px-3 py-2 text-right font-semibold">{formatCurrency(t.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex items-end gap-4">
            <div>
              <label htmlFor="ws-qty" className="block text-xs text-slate-500 mb-1">Quantity ({product.unit}s, MOQ {product.moq})</label>
              <input id="ws-qty" type="number" min={product.moq} value={qty} onChange={(e) => setQty(Math.max(product.moq, Number(e.target.value) || product.moq))} className="w-28 px-3 py-2 rounded border border-slate-300 text-sm focus:outline-none focus:border-blue-500" />
            </div>
            <Button onClick={handleAdd} className="mb-0.5">{added ? <><CheckCircle2 className="w-4 h-4" /> Added</> : 'Add to Bulk Order'}</Button>
          </div>
          <p className="text-xs text-slate-400 mt-2">Lead time: {product.leadTime} · {product.stock} {product.unit}s in stock</p>

          <div className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-2">Specifications</p>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {Object.entries(product.specifications).map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-slate-100 pb-1.5"><dt className="text-slate-500">{k}</dt><dd className="font-medium text-slate-800">{v}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}

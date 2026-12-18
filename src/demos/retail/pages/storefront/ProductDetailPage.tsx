import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Check } from 'lucide-react';
import { useStore } from '@/demos/retail/hooks/useStore';
import { formatCurrency } from '@/shared/utils/format';
import { RS, serif } from '@/demos/retail/layouts/StorefrontLayout';

export function ProductDetailPage() {
  const { slug } = useParams();
  const { getProduct, addToCart, toggleWishlist, isWishlisted } = useStore();
  const product = slug ? getProduct(slug) : undefined;
  const [size, setSize] = useState(product?.sizes[0] ?? '');
  const [color, setColor] = useState(product?.colors[0] ?? '');
  const [added, setAdded] = useState(false);

  if (!product) {
    return <div className="max-w-xl mx-auto px-4 py-24 text-center"><p className="opacity-60">Product not found.</p><Link to="/retail/shop" className="underline text-sm mt-2 inline-block">Back to Shop</Link></div>;
  }

  const handleAdd = () => {
    addToCart({ productId: product.id, name: product.name, price: product.price, size, color, quantity: 1 });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid md:grid-cols-2 gap-10">
      <div className="aspect-[4/5] bg-stone-100 overflow-hidden"><img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" /></div>
      <div>
        <p className="text-xs uppercase tracking-wide opacity-50">{product.brand}</p>
        <h1 className="text-3xl mt-1 mb-3" style={serif}>{product.name}</h1>
        <p className="text-lg mb-1">{formatCurrency(product.price)} {product.compareAtPrice && <span className="line-through opacity-40 text-sm ml-2">{formatCurrency(product.compareAtPrice)}</span>}</p>
        <p className="opacity-70 mt-4 mb-6">{product.description}</p>

        <div className="mb-5">
          <p className="text-xs uppercase tracking-wide opacity-50 mb-2">Colour: {color}</p>
          <div className="flex gap-2">
            {product.colors.map((c) => <button key={c} onClick={() => setColor(c)} className={`px-3 py-1.5 text-xs border rounded-full ${color === c ? 'border-black bg-black text-white' : 'border-stone-300'}`}>{c}</button>)}
          </div>
        </div>
        <div className="mb-6">
          <p className="text-xs uppercase tracking-wide opacity-50 mb-2">Size</p>
          <div className="flex gap-2 flex-wrap">
            {product.sizes.map((s) => <button key={s} onClick={() => setSize(s)} className={`w-10 h-10 text-xs border rounded-full ${size === s ? 'border-black bg-black text-white' : 'border-stone-300'}`}>{s}</button>)}
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={handleAdd} disabled={product.status === 'sold-out'} className="flex-1 py-3 text-sm uppercase tracking-[0.15em] text-white disabled:opacity-40" style={{ backgroundColor: RS.ink }}>
            {product.status === 'sold-out' ? 'Sold Out' : added ? <span className="flex items-center justify-center gap-2"><Check className="w-4 h-4" /> Added</span> : 'Add to Bag'}
          </button>
          <button onClick={() => toggleWishlist(product.id)} className="w-12 border border-stone-300 flex items-center justify-center">
            <Heart className="w-4 h-4" fill={isWishlisted(product.id) ? RS.accent : 'none'} color={isWishlisted(product.id) ? RS.accent : '#191714'} />
          </button>
        </div>

        <dl className="mt-8 space-y-2 text-sm">
          {Object.entries(product.specifications).map(([k, v]) => (
            <div key={k} className="flex justify-between border-b border-stone-100 pb-2"><dt className="opacity-50">{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </div>
    </div>
  );
}

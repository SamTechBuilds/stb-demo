import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Minus, Plus, ChevronRight, Check, Truck, Shield, RotateCcw } from 'lucide-react';
import { useStore } from '@/demos/auto-parts/hooks/useStore';
import { Button, Badge } from '@/shared/ui';
import { formatCurrency } from '@/shared/utils/format';
import { useToast } from '@/shared/hooks/useToast';

export function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const { getProduct, addToCart, products } = useStore();
  const { toast } = useToast();
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const product = getProduct(slug ?? '');

  if (!product) {
    return (
      <div className="container-app py-20 text-center">
        <h2 className="text-2xl font-bold text-navy-900 mb-2">Product Not Found</h2>
        <p className="text-navy-500 mb-4">The product you are looking for does not exist.</p>
        <Link to="/auto-parts/catalogue">
          <Button>Browse Catalogue</Button>
        </Link>
      </div>
    );
  }

  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="container-app py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-xs text-navy-400 mb-6">
        <Link to="/auto-parts" className="hover:text-navy-600">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <Link to="/auto-parts/catalogue" className="hover:text-navy-600">Catalogue</Link>
        <ChevronRight className="w-3 h-3" />
        <Link
          to={`/auto-parts/catalogue?category=${product.category.toLowerCase().replace(/\s+/g, '-')}`}
          className="hover:text-navy-600"
        >
          {product.category}
        </Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-navy-600">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
        {/* Images */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="aspect-square bg-navy-100 rounded-xl overflow-hidden mb-3">
            <img
              src={product.images[activeImage] ?? product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                    i === activeImage ? 'border-accent-500' : 'border-navy-200'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Badge variant={product.stock > 0 ? 'success' : 'danger'} className="mb-3">
            {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
          </Badge>

          <h1 className="font-display text-2xl md:text-3xl font-bold text-navy-900 mb-2">
            {product.name}
          </h1>

          <div className="flex items-center gap-3 text-sm text-navy-500 mb-4">
            <span>Part: {product.partNumber}</span>
            <span>|</span>
            <span>Brand: {product.brand}</span>
          </div>

          <div className="flex items-baseline gap-3 mb-4">
            <span className="text-3xl font-bold text-navy-900">{formatCurrency(product.price)}</span>
            {product.mrp > product.price && (
              <>
                <span className="text-lg text-navy-400 line-through">{formatCurrency(product.mrp)}</span>
                <Badge variant="success">Save {discount}%</Badge>
              </>
            )}
          </div>

          <p className="text-navy-600 text-sm leading-relaxed mb-6">{product.description}</p>

          {/* Quantity + Add to cart */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-navy-300 rounded-lg">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="p-2 text-navy-500 hover:text-navy-900 transition-colors"
                aria-label="Decrease"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-medium text-navy-900">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="p-2 text-navy-500 hover:text-navy-900 transition-colors"
                aria-label="Increase"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <Button
              size="lg"
              className="flex-1"
              disabled={product.stock === 0}
              onClick={() => {
                addToCart(product, qty);
                toast(`${product.name} added to cart`, 'success');
                setQty(1);
              }}
            >
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </Button>
          </div>

          {/* Promises */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { icon: Truck, text: 'Free delivery above ₹2,000' },
              { icon: Shield, text: 'Quality assured parts' },
              { icon: RotateCcw, text: '7-day returns (demo)' },
            ].map((p) => (
              <div key={p.text} className="flex flex-col items-center text-center gap-1.5 p-3 bg-navy-50 rounded-lg">
                <p.icon className="w-4 h-4 text-accent-600" />
                <span className="text-[11px] text-navy-500 leading-tight">{p.text}</span>
              </div>
            ))}
          </div>

          {/* Compatibility */}
          {product.compatibility.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-navy-900 mb-2">Compatible Vehicles</h3>
              <div className="flex flex-wrap gap-2">
                {product.compatibility.map((v) => (
                  <span key={v} className="inline-flex items-center gap-1 bg-navy-50 text-navy-600 text-xs px-2.5 py-1 rounded-full">
                    <Check className="w-3 h-3 text-emerald-500" /> {v}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Specifications */}
          {Object.keys(product.specifications).length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-navy-900 mb-2">Specifications</h3>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                {Object.entries(product.specifications).map(([key, val]) => (
                  <div key={key} className="flex justify-between py-1.5 border-b border-navy-100">
                    <span className="text-navy-500">{key}</span>
                    <span className="text-navy-900 font-medium">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section>
          <h2 className="font-display text-xl font-bold text-navy-900 mb-5">Related Parts</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p) => (
              <Link key={p.id} to={`/auto-parts/product/${p.slug}`} className="block">
                <div className="bg-white rounded-xl border border-navy-200 overflow-hidden hover:shadow-md transition-shadow">
                  <div className="aspect-square bg-navy-100">
                    <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-navy-400 mb-0.5">{p.brand}</p>
                    <h3 className="text-sm font-medium text-navy-900 line-clamp-1">{p.name}</h3>
                    <p className="text-sm font-bold text-navy-900 mt-1">{formatCurrency(p.price)}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

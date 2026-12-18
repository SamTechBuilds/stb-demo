import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, FileText } from 'lucide-react';
import { useManufacturingStore } from '../../hooks/useManufacturingStore';

const IC = { forge: '#E8540C', carbon: '#0C0C0C' } as const;

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { getProduct, products } = useManufacturingStore();
  const product = getProduct(slug ?? '');

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="font-mono text-zinc-400">Product not found.</p>
        <Link to="/manufacturing/products" className="inline-flex items-center gap-2 mt-4 text-sm font-medium" style={{ color: IC.forge }}>
          <ArrowLeft className="w-4 h-4" /> Back to Catalogue
        </Link>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      {/* Breadcrumb */}
      <div className="border-b-2 border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-2 text-xs font-mono text-zinc-400">
          <Link to="/manufacturing/products" className="hover:text-zinc-900 transition-colors">Products</Link>
          <span>/</span>
          <span className="text-zinc-600">{product.name}</span>
        </div>
      </div>

      {/* Main */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="lg:grid lg:grid-cols-2 gap-10">
          {/* Image */}
          <div className="border-2 border-zinc-200 bg-zinc-50 aspect-[4/3] overflow-hidden mb-6 lg:mb-0">
            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
          </div>

          {/* Info */}
          <div>
            <p className="font-mono text-xs tracking-wider uppercase mb-2" style={{ color: IC.forge }}>{product.category}</p>
            <h1 className="text-2xl md:text-3xl font-bold text-zinc-900 leading-tight" style={{ fontFamily: "'Space Grotesk', system-ui" }}>
              {product.name}
            </h1>
            <p className="font-mono text-xs text-zinc-400 mt-1">{product.sku}</p>

            <div className="mt-4 flex items-center gap-3">
              <span className={`text-xs font-mono uppercase px-2 py-1 border ${
                product.status === 'available' ? 'border-emerald-300 text-emerald-700 bg-emerald-50'
                  : product.status === 'made-to-order' ? 'border-amber-300 text-amber-700 bg-amber-50'
                  : 'border-zinc-300 text-zinc-500 bg-zinc-50'
              }`}>
                {product.status.replace('-', ' ')}
              </span>
              {product.featured && (
                <span className="text-xs font-mono uppercase px-2 py-1 border border-zinc-900 text-zinc-900">Featured</span>
              )}
            </div>

            <p className="text-zinc-600 mt-5 leading-relaxed">{product.description}</p>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono text-zinc-900">₹{product.price.toLocaleString('en-IN')}</span>
              <span className="text-xs text-zinc-400 font-mono">indicative base price</span>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/manufacturing/rfq"
                className="px-6 py-3 text-white text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"
                style={{ background: IC.forge }}
              >
                <FileText className="w-4 h-4" /> Request Quotation
              </Link>
              <Link
                to="/manufacturing/contact"
                className="px-6 py-3 border-2 border-zinc-900 text-zinc-900 text-sm font-semibold hover:bg-zinc-900 hover:text-white transition-colors"
              >
                Contact Sales
              </Link>
            </div>
            <p className="text-[10px] text-zinc-400 font-mono mt-2">Demo — no real quotation will be generated.</p>
          </div>
        </div>
      </section>

      {/* Specifications table */}
      <section className="border-t-2 border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <h2 className="text-xl font-bold text-zinc-900 mb-6" style={{ fontFamily: "'Space Grotesk', system-ui" }}>
            Technical Specifications
          </h2>
          <div className="border-2 border-zinc-900">
            {Object.entries(product.specifications).map(([key, val], i) => (
              <div key={key} className={`grid grid-cols-[200px_1fr] ${i > 0 ? 'border-t-2 border-zinc-200' : ''}`}>
                <div className="p-3 bg-zinc-50 font-mono text-xs uppercase tracking-wider text-zinc-500 border-r-2 border-zinc-200">
                  {key}
                </div>
                <div className="p-3 font-mono text-sm text-zinc-900">{val}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Variants & Applications */}
      <section className="max-w-7xl mx-auto px-4 pb-10 grid md:grid-cols-2 gap-8">
        {/* Variants */}
        <div>
          <h3 className="text-lg font-bold text-zinc-900 mb-4" style={{ fontFamily: "'Space Grotesk', system-ui" }}>Available Variants</h3>
          <div className="border-2 border-zinc-200">
            {product.variants.map((v, i) => (
              <div key={v} className={`px-4 py-3 font-mono text-sm ${i > 0 ? 'border-t border-zinc-100' : ''}`}>
                {v}
              </div>
            ))}
          </div>
        </div>
        {/* Applications */}
        <div>
          <h3 className="text-lg font-bold text-zinc-900 mb-4" style={{ fontFamily: "'Space Grotesk', system-ui" }}>Applications</h3>
          <div className="border-2 border-zinc-200">
            {product.applications.map((a, i) => (
              <div key={a} className={`px-4 py-3 text-sm text-zinc-700 ${i > 0 ? 'border-t border-zinc-100' : ''}`}>
                {a}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-zinc-900 py-14">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-end justify-between mb-8">
              <h2 className="text-xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', system-ui" }}>Related Products</h2>
              <Link to="/manufacturing/products" className="text-sm font-medium flex items-center gap-1" style={{ color: IC.forge }}>
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((p) => (
                <Link key={p.id} to={`/manufacturing/products/${p.slug}`} className="border-2 border-zinc-700 hover:border-zinc-500 transition-colors group">
                  <div className="aspect-[4/3] bg-zinc-800 overflow-hidden">
                    <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="p-4">
                    <p className="font-mono text-[10px] uppercase" style={{ color: IC.forge }}>{p.category}</p>
                    <p className="text-white text-sm font-semibold mt-1" style={{ fontFamily: "'Space Grotesk', system-ui" }}>{p.name}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </motion.div>
  );
}

import { useState, useMemo, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Headphones,
  Star,
  Zap,
  Cog,
  Disc3,
  Activity,
  Filter,
  Sparkles,
  Search,
  CheckCircle2,
  Heart,
} from 'lucide-react';
import { useStore } from '@/demos/auto-parts/hooks/useStore';
import { CATEGORIES } from '@/demos/auto-parts/data';
import { cn } from '@/shared/utils/cn';
import { Button } from '@/shared/ui';
import { formatCurrency } from '@/shared/utils/format';

const catIcons: Record<string, React.ElementType> = {
  cog: Cog, disc: Disc3, zap: Zap, activity: Activity, filter: Filter, sparkles: Sparkles,
};

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.4 },
};

/* ── Vehicle Finder — searches live product compatibility data ── */
function VehicleFinder() {
  const { products } = useStore();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const vehicles = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.compatibility.forEach((c) => {
      if (!/^(all|universal)/i.test(c)) set.add(c);
    }));
    return Array.from(set).sort();
  }, [products]);

  const matches = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return vehicles.filter((v) => v.toLowerCase().includes(q)).slice(0, 7);
  }, [query, vehicles]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const runSearch = (value: string) => {
    if (!value.trim()) return;
    navigate(`/auto-parts/catalogue?search=${encodeURIComponent(value)}`);
    setOpen(false);
  };

  const partsCount = (vehicle: string) =>
    products.filter((p) => p.compatibility.some((c) => c.toLowerCase() === vehicle.toLowerCase())).length;

  return (
    <div ref={wrapRef} className="relative bg-white rounded-2xl shadow-xl shadow-black/20 p-5 sm:p-6">
      <p className="text-xs font-bold uppercase tracking-wider text-navy-900 mb-1 flex items-center gap-2">
        <CheckCircle2 className="w-4 h-4 text-accent-600" /> Find Parts for Your Vehicle
      </p>
      <p className="text-xs text-navy-400 mb-4">Search by make and model to see compatible parts</p>
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => { if (e.key === 'Enter') runSearch(query); }}
          placeholder="e.g. Maruti Swift, Honda City, Pulsar 150..."
          className="w-full pl-10 pr-28 py-3.5 rounded-lg border border-navy-200 text-sm text-navy-900 placeholder:text-navy-300 focus:outline-none focus:border-accent-400 focus:ring-2 focus:ring-accent-100"
        />
        <button
          onClick={() => runSearch(query)}
          className="absolute right-1.5 top-1.5 bottom-1.5 px-4 bg-accent-500 hover:bg-accent-600 text-white text-sm font-semibold rounded-md transition-colors"
        >
          Search
        </button>

        {open && matches.length > 0 && (
          <div className="absolute z-20 left-0 right-0 mt-2 bg-white border border-navy-100 rounded-lg shadow-lg overflow-hidden">
            {matches.map((v) => (
              <button
                key={v}
                onClick={() => runSearch(v)}
                className="w-full flex items-center justify-between px-4 py-2.5 text-sm text-left hover:bg-navy-50 transition-colors"
              >
                <span className="text-navy-800">{v}</span>
                <span className="text-xs text-navy-400">{partsCount(v)} parts</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-2 mt-4">
        <span className="text-xs text-navy-400 mt-1.5">Popular:</span>
        {['Maruti Swift', 'Honda City', 'Tata Nexon', 'Pulsar 150'].map((v) => (
          <button
            key={v}
            onClick={() => runSearch(v)}
            className="text-xs font-medium px-2.5 py-1.5 rounded-md bg-navy-50 text-navy-600 hover:bg-navy-100 transition-colors"
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}

export function HomePage() {
  const { products } = useStore();
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);

  return (
    <>
      {/* Hero — vehicle finder is the primary mechanism, not a generic text block */}
      <section className="bg-navy-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }} />
        <div className="container-app py-14 md:py-20 relative">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-center">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <p className="text-accent-400 text-xs font-bold uppercase tracking-wider mb-4">Demo Store — Fictional Catalogue</p>
              <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-5">
                Genuine-fit parts for every vehicle on the road
              </h1>
              <p className="text-navy-300 text-lg leading-relaxed mb-8 max-w-lg">
                25+ components across six categories, matched to your exact make and model — from engine internals to lifestyle accessories.
              </p>
              <div className="hidden lg:flex items-center gap-6 text-sm text-navy-400">
                <span className="flex items-center gap-2"><Truck className="w-4 h-4 text-accent-400" /> Free delivery over ₹2,000</span>
                <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-accent-400" /> OE-standard parts</span>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
              <VehicleFinder />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust strip — distinct rhythm from hero, horizontal rule not cards */}
      <section className="bg-white border-b border-navy-100">
        <div className="container-app py-5">
          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-x-10 gap-y-3 text-sm">
            <span className="flex items-center gap-2.5 text-navy-600"><Truck className="w-4 h-4 text-accent-500" /> Free delivery on orders above ₹2,000 <em className="text-navy-300 not-italic">(simulated)</em></span>
            <span className="flex items-center gap-2.5 text-navy-600"><ShieldCheck className="w-4 h-4 text-accent-500" /> Parts meet OE standards <em className="text-navy-300 not-italic">(demo)</em></span>
            <span className="flex items-center gap-2.5 text-navy-600"><Headphones className="w-4 h-4 text-accent-500" /> Support available 24/7 <em className="text-navy-300 not-italic">(demo)</em></span>
          </div>
        </div>
      </section>

      {/* Categories — list treatment, not icon-tile grid, so it reads differently from product cards below */}
      <section className="bg-navy-50">
        <div className="container-app py-14">
          <motion.div {...fadeUp} className="mb-8">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-navy-900 mb-1">Shop by System</h2>
            <p className="text-navy-500 text-sm">Parts organised the way mechanics think about a vehicle</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CATEGORIES.map((cat, i) => {
              const Icon = catIcons[cat.icon] ?? Cog;
              const count = products.filter((p) => p.category === cat.name).length;
              return (
                <motion.div key={cat.id} {...fadeUp} transition={{ duration: 0.4, delay: i * 0.03 }}>
                  <Link
                    to={`/auto-parts/catalogue?category=${cat.slug}`}
                    className="flex items-center gap-4 p-4 bg-white rounded-lg border border-navy-100 hover:border-accent-300 hover:shadow-sm transition-all group"
                  >
                    <div className="w-11 h-11 rounded-lg bg-navy-900 group-hover:bg-accent-500 flex items-center justify-center shrink-0 transition-colors">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-navy-900">{cat.name}</p>
                      <p className="text-xs text-navy-400">{count} parts available</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-navy-300 group-hover:text-accent-500 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-white">
        <div className="container-app py-14">
          <motion.div {...fadeUp} className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-navy-900 mb-1">Featured Parts</h2>
              <p className="text-navy-500 text-sm">Hand-picked for quality and value</p>
            </div>
            <Link to="/auto-parts/catalogue" className="text-accent-600 text-sm font-medium hover:text-accent-700 flex items-center gap-1 shrink-0">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      {/* Best sellers */}
      <section className="bg-navy-50">
        <div className="container-app py-14">
          <motion.div {...fadeUp} className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-navy-900 mb-1">Best Sellers</h2>
              <p className="text-navy-500 text-sm">Most popular with our demo customers</p>
            </div>
            <Link to="/auto-parts/catalogue" className="text-accent-600 text-sm font-medium hover:text-accent-700 flex items-center gap-1 shrink-0">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {bestSellers.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      {/* CTA — solid brand color, not a decorative gradient wash */}
      <section className="bg-navy-900">
        <div className="container-app py-14 md:flex items-center justify-between gap-10">
          <div className="mb-6 md:mb-0 max-w-lg">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">Can't find the right part?</h2>
            <p className="text-navy-300">Browse the full catalogue of 25+ parts or search directly by your vehicle model.</p>
          </div>
          <Link to="/auto-parts/catalogue" className="shrink-0">
            <Button size="lg">Browse Catalogue <ArrowRight className="w-5 h-5" /></Button>
          </Link>
        </div>
      </section>
    </>
  );
}

/* ── Shared product card (used on home and catalogue) ── */
import type { Product } from '../../types';

function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const wishlisted = isWishlisted(product.id);

  return (
    <motion.div
      {...fadeUp}
      className="relative bg-white rounded-xl border border-navy-200 overflow-hidden group hover:shadow-lg transition-shadow"
    >
      <Link to={`/auto-parts/product/${product.slug}`}>
        <div className="aspect-square bg-navy-100 relative overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {discount > 0 && (
            <span className="absolute top-3 left-3 bg-accent-500 text-white text-xs font-bold px-2 py-0.5 rounded">
              -{discount}%
            </span>
          )}
          {product.bestSeller && (
            <span className="absolute bottom-3 left-3 bg-navy-900 text-white text-xs font-medium px-2 py-0.5 rounded flex items-center gap-1">
              <Star className="w-3 h-3" /> Best Seller
            </span>
          )}
        </div>
      </Link>
      <button
        type="button"
        onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}
        aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        aria-pressed={wishlisted}
        className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-sm hover:bg-white transition-colors"
      >
        <Heart className={cn('w-4 h-4 transition-colors', wishlisted ? 'fill-accent-500 text-accent-500' : 'text-navy-400')} />
      </button>
      <div className="p-4">
        <p className="text-xs text-navy-400 mb-1">{product.category}</p>
        <Link to={`/auto-parts/product/${product.slug}`}>
          <h3 className="text-sm font-semibold text-navy-900 leading-snug hover:text-accent-600 transition-colors line-clamp-2 mb-2">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-lg font-bold text-navy-900">
            {formatCurrency(product.price)}
          </span>
          {product.mrp > product.price && (
            <span className="text-xs text-navy-400 line-through">
              {formatCurrency(product.mrp)}
            </span>
          )}
        </div>
        <Button
          size="sm"
          className="w-full"
          onClick={() => addToCart(product)}
          disabled={product.stock === 0}
        >
          {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </Button>
      </div>
    </motion.div>
  );
}

export { ProductCard };

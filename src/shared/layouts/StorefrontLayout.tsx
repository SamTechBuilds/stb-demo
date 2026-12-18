import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart,
  Search,
  Menu,
  X,
  Wrench,
  Phone,
  Mail,
  ChevronDown,
  Heart,
  User,
} from 'lucide-react';
import { useStore } from '@/demos/auto-parts/hooks/useStore';
import { CATEGORIES } from '@/demos/auto-parts/data';
import { cn } from '@/shared/utils/cn';

export function StorefrontLayout() {
  const { cartCount, wishlist } = useStore();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navLinks = [
    { to: '/auto-parts', label: 'Home', exact: true },
    { to: '/auto-parts/catalogue', label: 'Catalogue' },
    { to: '/auto-parts/about', label: 'About' },
    { to: '/auto-parts/contact', label: 'Contact' },
  ];

  const isActive = (to: string, exact?: boolean) =>
    exact ? location.pathname === to : location.pathname.startsWith(to);

  return (
    <div className="min-h-screen flex flex-col bg-navy-50">
      {/* Top banner */}
      <div className="bg-navy-900 text-navy-200 text-xs py-1.5">
        <div className="container-app flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Phone className="w-3 h-3" /> +91 98765 00000 (Demo)
            </span>
            <span className="hidden sm:flex items-center gap-1">
              <Mail className="w-3 h-3" /> info@demo.store
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="bg-accent-500/20 text-accent-300 px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider">
              Demo Store
            </span>
            <Link
              to="/auto-parts/track"
              className="hover:text-white transition-colors"
            >
              Track Order
            </Link>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="bg-white border-b border-navy-200 sticky top-0 z-40">
        <div className="container-app flex items-center justify-between h-16">
          <Link
            to="/auto-parts"
            className="flex items-center gap-2 text-navy-900 font-bold text-xl tracking-tight"
          >
            <div className="w-9 h-9 rounded-lg bg-accent-500 flex items-center justify-center">
              <Wrench className="w-5 h-5 text-white" />
            </div>
            <span className="font-display">
              AutoParts<span className="text-accent-500"> Pro</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  isActive(link.to, link.exact)
                    ? 'bg-accent-50 text-accent-600'
                    : 'text-navy-600 hover:bg-navy-50 hover:text-navy-900',
                )}
              >
                {link.label}
              </Link>
            ))}

            {/* Categories dropdown */}
            <div className="relative group">
              <button className="px-3 py-2 rounded-lg text-sm font-medium text-navy-600 hover:bg-navy-50 hover:text-navy-900 transition-colors flex items-center gap-1">
                Categories <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <div className="absolute top-full left-0 pt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <div className="bg-white rounded-xl shadow-lg border border-navy-200 py-2 w-56">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/auto-parts/catalogue?category=${cat.slug}`}
                      className="block px-4 py-2 text-sm text-navy-700 hover:bg-navy-50 hover:text-accent-600 transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-lg text-navy-500 hover:bg-navy-50 transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              to="/auto-parts/wishlist"
              className="relative p-2 rounded-lg text-navy-500 hover:bg-navy-50 transition-colors hidden sm:inline-flex"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-accent-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlist.length > 9 ? '9+' : wishlist.length}
                </span>
              )}
            </Link>

            <Link
              to="/auto-parts/account"
              className="p-2 rounded-lg text-navy-500 hover:bg-navy-50 transition-colors hidden sm:inline-flex"
              aria-label="Account"
            >
              <User className="w-5 h-5" />
            </Link>

            <Link
              to="/auto-parts/cart"
              className="relative p-2 rounded-lg text-navy-500 hover:bg-navy-50 transition-colors"
              aria-label="Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-accent-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>

            <Link
              to="/auto-parts/admin"
              className="hidden sm:inline-flex px-3 py-1.5 rounded-lg text-xs font-medium bg-navy-900 text-white hover:bg-navy-800 transition-colors"
            >
              Admin
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-navy-500 hover:bg-navy-50 transition-colors md:hidden"
              aria-label="Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Search bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-navy-100 overflow-hidden"
            >
              <div className="container-app py-3">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (searchQuery.trim()) {
                      window.location.href = `/auto-parts/catalogue?search=${encodeURIComponent(searchQuery)}`;
                    }
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    placeholder="Search parts by name, number, or vehicle..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 px-4 py-2 rounded-lg border border-navy-300 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500/40"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-accent-500 text-white rounded-lg text-sm font-medium hover:bg-accent-600 transition-colors"
                  >
                    Search
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-navy-100 overflow-hidden md:hidden"
            >
              <nav className="container-app py-3 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                      isActive(link.to, link.exact)
                        ? 'bg-accent-50 text-accent-600'
                        : 'text-navy-600 hover:bg-navy-50',
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="border-t border-navy-100 pt-2 mt-1">
                  <p className="px-3 py-1 text-xs font-semibold text-navy-400 uppercase tracking-wider">
                    Categories
                  </p>
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/auto-parts/catalogue?category=${cat.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-3 py-2 text-sm text-navy-600 hover:bg-navy-50 rounded-lg"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
                <div className="border-t border-navy-100 pt-2 mt-1 flex gap-2">
                  <Link
                    to="/auto-parts/wishlist"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex-1 px-3 py-2 rounded-lg text-sm font-medium text-navy-600 hover:bg-navy-50 text-center border border-navy-200"
                  >
                    Wishlist
                  </Link>
                  <Link
                    to="/auto-parts/account"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex-1 px-3 py-2 rounded-lg text-sm font-medium text-navy-600 hover:bg-navy-50 text-center border border-navy-200"
                  >
                    Account
                  </Link>
                </div>
                <Link
                  to="/auto-parts/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 px-3 py-2 rounded-lg text-sm font-medium bg-navy-900 text-white text-center"
                >
                  Admin Dashboard
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Page content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-navy-900 text-navy-300 mt-auto">
        <div className="container-app py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 text-white font-bold text-lg mb-3">
                <Wrench className="w-5 h-5 text-accent-400" />
                AutoParts Pro
              </div>
              <p className="text-sm text-navy-400 leading-relaxed">
                Premium automotive spare parts e-commerce demo. All products, orders
                and transactions are fictional demo data.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold text-sm mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                {navLinks.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold text-sm mb-3">Categories</h4>
              <ul className="space-y-2 text-sm">
                {CATEGORIES.map((c) => (
                  <li key={c.id}>
                    <Link
                      to={`/auto-parts/catalogue?category=${c.slug}`}
                      className="hover:text-white transition-colors"
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold text-sm mb-3">Contact (Demo)</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" /> +91 98765 00000
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" /> info@demo.store
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-navy-800 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-navy-500">
            <p>
              This is a demo application. No real transactions occur. All data is
              fictional.
            </p>
            <p>
              Built by{' '}
              <a
                href="https://samtechweb.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-400 hover:text-accent-300 transition-colors"
              >
                Sam Tech Builds
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

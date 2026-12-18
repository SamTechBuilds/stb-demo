import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '@/demos/auto-parts/hooks/useStore';
import { Button } from '@/shared/ui';
import { formatCurrency } from '@/shared/utils/format';

export function CartPage() {
  const { cart, updateCartQty, removeFromCart, cartTotal } = useStore();
  const shipping = cartTotal >= 2000 ? 0 : 99;
  const tax = Math.round(cartTotal * 0.18);
  const grandTotal = cartTotal + shipping + tax;

  if (cart.length === 0) {
    return (
      <div className="container-app py-20 text-center">
        <ShoppingBag className="w-16 h-16 text-navy-300 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-navy-900 mb-2">Your cart is empty</h2>
        <p className="text-navy-500 mb-6">Add some parts to get started.</p>
        <Link to="/auto-parts/catalogue">
          <Button>Browse Catalogue</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container-app py-8">
      <h1 className="font-display text-2xl md:text-3xl font-bold text-navy-900 mb-6">
        Shopping Cart ({cart.length} {cart.length === 1 ? 'item' : 'items'})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <motion.div
              key={item.productId}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white rounded-xl border border-navy-200 p-4 flex gap-4"
            >
              <div className="w-20 h-20 rounded-lg bg-navy-100 overflow-hidden shrink-0">
                {item.image && (
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <Link
                  to={`/auto-parts/product/${item.productId}`}
                  className="text-sm font-semibold text-navy-900 hover:text-accent-600 transition-colors line-clamp-1"
                >
                  {item.name}
                </Link>
                <p className="text-sm font-bold text-navy-900 mt-1">
                  {formatCurrency(item.price)}
                </p>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center border border-navy-300 rounded-lg">
                    <button
                      onClick={() => updateCartQty(item.productId, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      className="p-1.5 text-navy-500 hover:text-navy-900 disabled:opacity-30"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQty(item.productId, item.quantity + 1)}
                      className="p-1.5 text-navy-500 hover:text-navy-900"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-navy-900">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      className="p-1.5 rounded-lg text-navy-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      aria-label="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-white rounded-xl border border-navy-200 p-5 h-fit sticky top-20">
          <h2 className="font-semibold text-navy-900 mb-4">Order Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-navy-600">
              <span>Subtotal</span>
              <span>{formatCurrency(cartTotal)}</span>
            </div>
            <div className="flex justify-between text-navy-600">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
            </div>
            <div className="flex justify-between text-navy-600">
              <span>Tax (18% GST)</span>
              <span>{formatCurrency(tax)}</span>
            </div>
            <div className="border-t border-navy-200 pt-3 flex justify-between text-navy-900 font-bold text-base">
              <span>Total</span>
              <span>{formatCurrency(grandTotal)}</span>
            </div>
          </div>
          {shipping > 0 && (
            <p className="text-xs text-navy-400 mt-3">
              Add {formatCurrency(2000 - cartTotal)} more for free delivery.
            </p>
          )}
          <Link to="/auto-parts/checkout" className="block mt-4">
            <Button className="w-full" size="lg">
              Proceed to Checkout <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
          <p className="text-[10px] text-center text-navy-400 mt-3">
            Payments are simulated. No real money moves.
          </p>
        </div>
      </div>
    </div>
  );
}

import { useCallback, useSyncExternalStore } from 'react';
import type { Product, CartItem, Order, Customer, OrderStatus, Enquiry, EnquiryStatus } from '../types';
import { PRODUCTS, SEED_CUSTOMERS, SEED_ORDERS } from '../data';
import { storageGet, storageSet } from '@/shared/utils/storage';
import { generateId } from '@/shared/utils/format';

// ── Keys ──
const KEYS = {
  cart: 'ap.cart',
  orders: 'ap.orders',
  customers: 'ap.customers',
  products: 'ap.products',
  wishlist: 'ap.wishlist',
  enquiries: 'ap.enquiries',
} as const;

// ── Listeners (external store pattern) ──
type Listener = () => void;
const listeners = new Set<Listener>();
function subscribe(cb: Listener) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
function emit() {
  listeners.forEach((l) => l());
}
let revision = 0;
function getSnapshot() {
  return revision;
}

// ── Helpers ──
function read<T>(key: string, fallback: T): T {
  return storageGet<T>(key) ?? fallback;
}
function write<T>(key: string, value: T) {
  storageSet(key, value);
  revision++;
  emit();
}

// ── Seed on first visit ──
function ensureSeeded() {
  if (!storageGet(KEYS.products)) {
    storageSet(KEYS.products, PRODUCTS);
    storageSet(KEYS.customers, SEED_CUSTOMERS);
    storageSet(KEYS.orders, SEED_ORDERS);
    storageSet(KEYS.cart, [] as CartItem[]);
  }
}
ensureSeeded();

// ── Public hook ──
export function useStore() {
  useSyncExternalStore(subscribe, getSnapshot);

  // ── Products ──
  const products: Product[] = read(KEYS.products, PRODUCTS);

  const getProduct = useCallback(
    (idOrSlug: string) =>
      products.find((p) => p.id === idOrSlug || p.slug === idOrSlug),
    [products],
  );

  const updateProduct = useCallback((id: string, patch: Partial<Product>) => {
    const list = read<Product[]>(KEYS.products, []);
    write(
      KEYS.products,
      list.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    );
  }, []);

  const addProduct = useCallback((product: Omit<Product, 'id' | 'createdAt'>) => {
    const list = read<Product[]>(KEYS.products, []);
    const newProduct: Product = {
      ...product,
      id: `p-${generateId()}`,
      createdAt: new Date().toISOString(),
    };
    write(KEYS.products, [...list, newProduct]);
    return newProduct;
  }, []);

  const deleteProduct = useCallback((id: string) => {
    const list = read<Product[]>(KEYS.products, []);
    write(
      KEYS.products,
      list.filter((p) => p.id !== id),
    );
  }, []);

  // ── Cart ──
  const cart: CartItem[] = read(KEYS.cart, []);

  const addToCart = useCallback((product: Product, qty = 1) => {
    const items = read<CartItem[]>(KEYS.cart, []);
    const existing = items.find((i) => i.productId === product.id);
    if (existing) {
      write(
        KEYS.cart,
        items.map((i) =>
          i.productId === product.id
            ? { ...i, quantity: i.quantity + qty }
            : i,
        ),
      );
    } else {
      write(KEYS.cart, [
        ...items,
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: qty,
          image: product.images[0] ?? '',
        },
      ]);
    }
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    const items = read<CartItem[]>(KEYS.cart, []);
    write(
      KEYS.cart,
      items.filter((i) => i.productId !== productId),
    );
  }, []);

  const updateCartQty = useCallback((productId: string, quantity: number) => {
    if (quantity < 1) return;
    const items = read<CartItem[]>(KEYS.cart, []);
    write(
      KEYS.cart,
      items.map((i) => (i.productId === productId ? { ...i, quantity } : i)),
    );
  }, []);

  const clearCart = useCallback(() => {
    write(KEYS.cart, []);
  }, []);

  const cartTotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  // ── Orders ──
  const orders: Order[] = read(KEYS.orders, []);

  const placeOrder = useCallback(
    (input: {
      customerName: string;
      customerEmail: string;
      shippingAddress: string;
      paymentMethod: string;
    }) => {
      const items = read<CartItem[]>(KEYS.cart, []);
      if (items.length === 0) return null;

      const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
      const shipping = subtotal >= 2000 ? 0 : 99;
      const tax = Math.round(subtotal * 0.18);

      const order: Order = {
        id: `ORD-${Date.now().toString(36).toUpperCase()}`,
        customerId: `cust-${generateId()}`,
        customerName: input.customerName,
        customerEmail: input.customerEmail,
        items,
        subtotal,
        shipping,
        tax,
        total: subtotal + shipping + tax,
        status: 'placed',
        shippingAddress: input.shippingAddress,
        paymentMethod: input.paymentMethod,
        timeline: [
          {
            status: 'placed',
            timestamp: new Date().toISOString(),
            note: 'Order placed (demo)',
          },
        ],
        createdAt: new Date().toISOString(),
      };

      const existing = read<Order[]>(KEYS.orders, []);
      write(KEYS.orders, [order, ...existing]);
      write(KEYS.cart, []);
      return order;
    },
    [],
  );

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus, note?: string) => {
      const list = read<Order[]>(KEYS.orders, []);
      write(
        KEYS.orders,
        list.map((o) =>
          o.id === orderId
            ? {
                ...o,
                status,
                timeline: [
                  ...o.timeline,
                  {
                    status,
                    timestamp: new Date().toISOString(),
                    note: note ?? `Status changed to ${status}`,
                  },
                ],
              }
            : o,
        ),
      );
    },
    [],
  );

  // ── Customers ──
  const customers: Customer[] = read(KEYS.customers, []);

  // ── Wishlist ──
  const wishlist: string[] = read(KEYS.wishlist, []);

  const toggleWishlist = useCallback((productId: string) => {
    const list = read<string[]>(KEYS.wishlist, []);
    write(
      KEYS.wishlist,
      list.includes(productId)
        ? list.filter((id) => id !== productId)
        : [...list, productId],
    );
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist],
  );

  // ── Enquiries (contact form submissions) ──
  const enquiries: Enquiry[] = read(KEYS.enquiries, []);

  const submitEnquiry = useCallback(
    (input: { name: string; email: string; subject: string; message: string }) => {
      const reference = `ENQ-${Date.now().toString(36).toUpperCase()}`;
      const enquiry: Enquiry = {
        id: `enq-${generateId()}`,
        reference,
        name: input.name,
        email: input.email,
        subject: input.subject,
        message: input.message,
        status: 'new',
        createdAt: new Date().toISOString(),
      };
      const list = read<Enquiry[]>(KEYS.enquiries, []);
      write(KEYS.enquiries, [enquiry, ...list]);
      return enquiry;
    },
    [],
  );

  const updateEnquiryStatus = useCallback((id: string, status: EnquiryStatus) => {
    const list = read<Enquiry[]>(KEYS.enquiries, []);
    write(
      KEYS.enquiries,
      list.map((e) => (e.id === id ? { ...e, status } : e)),
    );
  }, []);

  // ── Reset ──
  const resetDemo = useCallback(() => {
    storageSet(KEYS.products, PRODUCTS);
    storageSet(KEYS.customers, SEED_CUSTOMERS);
    storageSet(KEYS.orders, SEED_ORDERS);
    storageSet(KEYS.cart, []);
    storageSet(KEYS.wishlist, []);
    storageSet(KEYS.enquiries, []);
    revision++;
    emit();
  }, []);

  return {
    // products
    products,
    getProduct,
    updateProduct,
    addProduct,
    deleteProduct,
    // cart
    cart,
    addToCart,
    removeFromCart,
    updateCartQty,
    clearCart,
    cartTotal,
    cartCount,
    // orders
    orders,
    placeOrder,
    updateOrderStatus,
    // customers
    customers,
    // wishlist
    wishlist,
    toggleWishlist,
    isWishlisted,
    // enquiries
    enquiries,
    submitEnquiry,
    updateEnquiryStatus,
    // reset
    resetDemo,
  } as const;
}

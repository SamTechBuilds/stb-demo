import { useCallback, useSyncExternalStore } from 'react';
import type { WsProduct, BulkOrder, BulkEnquiry, Account, OrderStatus, EnquiryStatus, BulkOrderItem } from '../types';
import { PRODUCTS, SEED_ACCOUNTS, SEED_ORDERS, SEED_ENQUIRIES } from '../data';
import { storageGet as read_, storageSet as write_ } from '@/shared/utils/storage';

const KEYS = {
  products: 'ws.products',
  accounts: 'ws.accounts',
  orders: 'ws.orders',
  enquiries: 'ws.enquiries',
  cart: 'ws.cart',
} as const;

type Listener = () => void;
const listeners = new Set<Listener>();
function subscribe(cb: Listener) { listeners.add(cb); return () => listeners.delete(cb); }
function emit() { listeners.forEach((l) => l()); }
let revision = 0;
function getSnapshot() { return revision; }

function read<T>(key: string, fallback: T): T {
  return read_<T>(key) ?? fallback;
}
function write<T>(key: string, value: T) {
  write_(key, value);
  revision++;
  emit();
}

function ensureSeeded() {
  if (!read_(KEYS.products)) {
    write_(KEYS.products, PRODUCTS);
    write_(KEYS.accounts, SEED_ACCOUNTS);
    write_(KEYS.orders, SEED_ORDERS);
    write_(KEYS.enquiries, SEED_ENQUIRIES);
  }
}
ensureSeeded();

export function useStore() {
  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const products: WsProduct[] = read(KEYS.products, []);
  const getProduct = useCallback((idOrSku: string) => products.find((p) => p.id === idOrSku || p.sku === idOrSku), [products]);

  const updateProduct = useCallback((id: string, patch: Partial<WsProduct>) => {
    const list = read<WsProduct[]>(KEYS.products, []);
    write(KEYS.products, list.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }, []);

  const addProduct = useCallback((input: Omit<WsProduct, 'id'>) => {
    const list = read<WsProduct[]>(KEYS.products, []);
    const product: WsProduct = { ...input, id: `wp-${Date.now().toString(36)}` };
    write(KEYS.products, [product, ...list]);
    return product;
  }, []);

  const deleteProduct = useCallback((id: string) => {
    const list = read<WsProduct[]>(KEYS.products, []);
    write(KEYS.products, list.filter((p) => p.id !== id));
  }, []);

  // ── Cart (bulk order builder) ──
  const cart: BulkOrderItem[] = read(KEYS.cart, []);

  const addToCart = useCallback((product: WsProduct, quantity: number) => {
    const list = read<BulkOrderItem[]>(KEYS.cart, []);
    const existing = list.find((i) => i.productId === product.id);
    const unitPrice = [...product.tierPricing].reverse().find((t) => quantity >= t.minQty)?.price ?? product.unitPrice;
    const next = existing
      ? list.map((i) => (i.productId === product.id ? { ...i, quantity: i.quantity + quantity, unitPrice } : i))
      : [...list, { productId: product.id, sku: product.sku, name: product.name, unitPrice, quantity }];
    write(KEYS.cart, next);
  }, []);

  const updateCartQty = useCallback((productId: string, quantity: number) => {
    const list = read<BulkOrderItem[]>(KEYS.cart, []);
    write(KEYS.cart, list.map((i) => (i.productId === productId ? { ...i, quantity } : i)));
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    const list = read<BulkOrderItem[]>(KEYS.cart, []);
    write(KEYS.cart, list.filter((i) => i.productId !== productId));
  }, []);

  const clearCart = useCallback(() => write(KEYS.cart, []), []);

  // ── Orders ──
  const orders: BulkOrder[] = read(KEYS.orders, []);

  const placeOrder = useCallback((input: { accountId: string; companyName: string; poNumber: string; items: BulkOrderItem[] }) => {
    const list = read<BulkOrder[]>(KEYS.orders, []);
    const now = new Date().toISOString();
    const orderNumber = `WO-${Date.now().toString(36).toUpperCase()}`;
    const subtotal = input.items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
    const order: BulkOrder = { id: orderNumber, orderNumber, ...input, subtotal, status: 'pending', createdAt: now, updatedAt: now };
    write(KEYS.orders, [order, ...list]);
    write(KEYS.cart, []);
    return order;
  }, []);

  const updateOrderStatus = useCallback((id: string, status: OrderStatus) => {
    const list = read<BulkOrder[]>(KEYS.orders, []);
    write(KEYS.orders, list.map((o) => (o.id === id ? { ...o, status, updatedAt: new Date().toISOString() } : o)));
  }, []);

  // ── Enquiries ──
  const enquiries: BulkEnquiry[] = read(KEYS.enquiries, []);

  const submitEnquiry = useCallback((input: Omit<BulkEnquiry, 'id' | 'reference' | 'status' | 'createdAt'>) => {
    const list = read<BulkEnquiry[]>(KEYS.enquiries, []);
    const reference = `WE-${Date.now().toString(36).toUpperCase()}`;
    const enquiry: BulkEnquiry = { ...input, id: reference, reference, status: 'new', createdAt: new Date().toISOString() };
    write(KEYS.enquiries, [enquiry, ...list]);
    return enquiry;
  }, []);

  const updateEnquiryStatus = useCallback((id: string, status: EnquiryStatus) => {
    const list = read<BulkEnquiry[]>(KEYS.enquiries, []);
    write(KEYS.enquiries, list.map((e) => (e.id === id ? { ...e, status } : e)));
  }, []);

  // ── Accounts ──
  const accounts: Account[] = read(KEYS.accounts, []);

  const resetDemo = useCallback(() => {
    write_(KEYS.products, PRODUCTS);
    write_(KEYS.accounts, SEED_ACCOUNTS);
    write_(KEYS.orders, SEED_ORDERS);
    write_(KEYS.enquiries, SEED_ENQUIRIES);
    write_(KEYS.cart, []);
    revision++;
    emit();
  }, []);

  return {
    products, getProduct, updateProduct, addProduct, deleteProduct,
    cart, addToCart, updateCartQty, removeFromCart, clearCart,
    orders, placeOrder, updateOrderStatus,
    enquiries, submitEnquiry, updateEnquiryStatus,
    accounts,
    resetDemo,
  } as const;
}

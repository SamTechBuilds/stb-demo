import { useCallback, useSyncExternalStore } from 'react';
import type { RsProduct, CartItem, RsOrder, OrderStatus } from '../types';
import { PRODUCTS } from '../data';
import { storageGet as read_, storageSet as write_ } from '@/shared/utils/storage';

const KEYS = { products: 'rs.products', cart: 'rs.cart', wishlist: 'rs.wishlist', orders: 'rs.orders' } as const;

const listeners = new Set<() => void>();
function subscribe(cb: () => void) { listeners.add(cb); return () => listeners.delete(cb); }
function emit() { listeners.forEach((l) => l()); }
let revision = 0;
function getSnapshot() { return revision; }
function read<T>(key: string, fallback: T): T { return read_<T>(key) ?? fallback; }
function write<T>(key: string, value: T) { write_(key, value); revision++; emit(); }

function ensureSeeded() {
  if (!read_(KEYS.products)) {
    write_(KEYS.products, PRODUCTS);
    write_(KEYS.orders, []);
    write_(KEYS.cart, []);
    write_(KEYS.wishlist, []);
  }
}
ensureSeeded();

export function useStore() {
  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const products: RsProduct[] = read(KEYS.products, []);
  const getProduct = useCallback((slug: string) => products.find((p) => p.slug === slug), [products]);
  const updateProduct = useCallback((id: string, patch: Partial<RsProduct>) => {
    const list = read<RsProduct[]>(KEYS.products, []);
    write(KEYS.products, list.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }, []);
  const deleteProduct = useCallback((id: string) => {
    write(KEYS.products, read<RsProduct[]>(KEYS.products, []).filter((p) => p.id !== id));
  }, []);

  const cart: CartItem[] = read(KEYS.cart, []);
  const addToCart = useCallback((item: CartItem) => {
    const list = read<CartItem[]>(KEYS.cart, []);
    const existing = list.find((i) => i.productId === item.productId && i.size === item.size && i.color === item.color);
    const next = existing
      ? list.map((i) => (i === existing ? { ...i, quantity: i.quantity + item.quantity } : i))
      : [...list, item];
    write(KEYS.cart, next);
  }, []);
  const updateCartQty = useCallback((idx: number, quantity: number) => {
    const list = read<CartItem[]>(KEYS.cart, []);
    write(KEYS.cart, list.map((i, n) => (n === idx ? { ...i, quantity } : i)));
  }, []);
  const removeFromCart = useCallback((idx: number) => {
    write(KEYS.cart, read<CartItem[]>(KEYS.cart, []).filter((_, n) => n !== idx));
  }, []);

  const wishlist: string[] = read(KEYS.wishlist, []);
  const toggleWishlist = useCallback((productId: string) => {
    const list = read<string[]>(KEYS.wishlist, []);
    write(KEYS.wishlist, list.includes(productId) ? list.filter((id) => id !== productId) : [...list, productId]);
  }, []);
  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const orders: RsOrder[] = read(KEYS.orders, []);
  const placeOrder = useCallback((customerName: string, customerEmail: string) => {
    const list = read<RsOrder[]>(KEYS.orders, []);
    const items = read<CartItem[]>(KEYS.cart, []);
    const total = items.reduce((s, i) => s + i.price * i.quantity, 0);
    const orderNumber = `RS-${Date.now().toString(36).toUpperCase()}`;
    const order: RsOrder = { id: orderNumber, orderNumber, customerName, customerEmail, items, total, status: 'placed', createdAt: new Date().toISOString() };
    write(KEYS.orders, [order, ...list]);
    write(KEYS.cart, []);
    return order;
  }, []);
  const updateOrderStatus = useCallback((id: string, status: OrderStatus) => {
    write(KEYS.orders, read<RsOrder[]>(KEYS.orders, []).map((o) => (o.id === id ? { ...o, status } : o)));
  }, []);

  const resetDemo = useCallback(() => {
    write_(KEYS.products, PRODUCTS);
    write_(KEYS.orders, []);
    write_(KEYS.cart, []);
    write_(KEYS.wishlist, []);
    revision++;
    emit();
  }, []);

  return {
    products, getProduct, updateProduct, deleteProduct,
    cart, addToCart, updateCartQty, removeFromCart,
    wishlist, toggleWishlist, isWishlisted,
    orders, placeOrder, updateOrderStatus,
    resetDemo,
  } as const;
}

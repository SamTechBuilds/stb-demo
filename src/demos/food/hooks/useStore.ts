import { useCallback, useSyncExternalStore } from 'react';
import type { CartItem, Order, OrderStatus } from '@/demos/food/types';
import { RESTAURANTS, MENU_ITEMS, SEED_ORDERS } from '@/demos/food/data';
import { storageGet as read_, storageSet as write_ } from '@/shared/utils/storage';

const KEYS = {
  restaurants: 'fo.restaurants',
  menuItems: 'fo.menuItems',
  cart: 'fo.cart',
  orders: 'fo.orders',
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
  if (!read_(KEYS.restaurants)) {
    write_(KEYS.restaurants, RESTAURANTS);
    write_(KEYS.menuItems, MENU_ITEMS);
    write_(KEYS.cart, [] as CartItem[]);
    write_(KEYS.orders, SEED_ORDERS);
  }
}
ensureSeeded();

function genRef(prefix: string) {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}`;
}

export function useStore() {
  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const restaurants = read(KEYS.restaurants, RESTAURANTS);
  const menuItems = read(KEYS.menuItems, MENU_ITEMS);
  const cart = read<CartItem[]>(KEYS.cart, []);
  const orders = read(KEYS.orders, SEED_ORDERS);

  const getRestaurant = useCallback((slug: string) => restaurants.find((r) => r.slug === slug), [restaurants]);
  const getMenuForRestaurant = useCallback((restaurantId: string) => menuItems.filter((m) => m.restaurantId === restaurantId), [menuItems]);

  const addToCart = useCallback((item: CartItem) => {
    // Enforce single-restaurant cart: switching restaurants clears the cart
    const existingRestaurant = cart[0]?.restaurantId;
    const base = existingRestaurant && existingRestaurant !== item.restaurantId ? [] : cart;
    const idx = base.findIndex((c) => c.menuItemId === item.menuItemId);
    if (idx >= 0) {
      const next = [...base];
      next[idx] = { ...next[idx], quantity: next[idx].quantity + item.quantity };
      write(KEYS.cart, next);
    } else {
      write(KEYS.cart, [...base, item]);
    }
  }, [cart]);

  const updateCartQty = useCallback((menuItemId: string, qty: number) => {
    write(KEYS.cart, cart.map((c) => (c.menuItemId === menuItemId ? { ...c, quantity: qty } : c)));
  }, [cart]);

  const removeFromCart = useCallback((menuItemId: string) => {
    write(KEYS.cart, cart.filter((c) => c.menuItemId !== menuItemId));
  }, [cart]);

  const clearCart = useCallback(() => write(KEYS.cart, []), []);

  const placeOrder = useCallback((input: { customerName: string; customerPhone: string; customerEmail: string; address: string }) => {
    if (cart.length === 0) throw new Error('Cart is empty');
    const restaurant = restaurants.find((r) => r.id === cart[0].restaurantId)!;
    const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const order: Order = {
      id: `ord-${Date.now()}`,
      reference: genRef('FO'),
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      items: cart,
      total,
      status: 'placed',
      createdAt: new Date().toISOString(),
      ...input,
    };
    write(KEYS.orders, [order, ...orders]);
    write(KEYS.cart, []);
    return order;
  }, [cart, orders, restaurants]);

  const updateOrderStatus = useCallback((id: string, status: OrderStatus) => {
    write(KEYS.orders, orders.map((o) => (o.id === id ? { ...o, status } : o)));
  }, [orders]);

  const resetDemo = useCallback(() => {
    write(KEYS.restaurants, RESTAURANTS);
    write(KEYS.menuItems, MENU_ITEMS);
    write(KEYS.cart, []);
    write(KEYS.orders, SEED_ORDERS);
  }, []);

  return { restaurants, getRestaurant, menuItems, getMenuForRestaurant, cart, addToCart, updateCartQty, removeFromCart, clearCart, orders, placeOrder, updateOrderStatus, resetDemo };
}

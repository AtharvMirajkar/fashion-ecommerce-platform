'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { Product } from '../lib-products';

type CartItem = { product: Product; quantity: number; size: string; color: string };
type StoreContextValue = {
  cart: CartItem[];
  wishlist: string[];
  cartCount: number;
  subtotal: number;
  addToCart: (product: Product, quantity?: number, size?: string, color?: string) => void;
  updateQuantity: (id: string, size: string, color: string, quantity: number) => void;
  removeFromCart: (id: string, size: string, color: string) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;
};

const StoreContext = createContext<StoreContextValue | null>(null);
const CART_KEY = 'vanza-cart-v1';
const WISHLIST_KEY = 'vanza-wishlist-v1';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem(CART_KEY);
      const savedWishlist = window.localStorage.getItem(WISHLIST_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    } catch {
      // Ignore malformed local storage and start clean.
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (ready) window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart, ready]);

  useEffect(() => {
    if (ready) window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }, [wishlist, ready]);

  const addToCart = (product: Product, quantity = 1, size = product.sizes[0] ?? 'M', color = product.colors[0] ?? 'Default') => {
    setCart(current => {
      const index = current.findIndex(item => item.product.id === product.id && item.size === size && item.color === color);
      if (index === -1) return [...current, { product, quantity, size, color }];
      return current.map((item, i) => i === index ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) } : item);
    });
  };

  const updateQuantity = (id: string, size: string, color: string, quantity: number) => {
    setCart(current => quantity <= 0
      ? current.filter(item => !(item.product.id === id && item.size === size && item.color === color))
      : current.map(item => item.product.id === id && item.size === size && item.color === color
        ? { ...item, quantity: Math.min(quantity, item.product.stock) }
        : item));
  };

  const removeFromCart = (id: string, size: string, color: string) => {
    setCart(current => current.filter(item => !(item.product.id === id && item.size === size && item.color === color)));
  };

  const toggleWishlist = (id: string) => {
    setWishlist(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id]);
  };

  const value = useMemo<StoreContextValue>(() => ({
    cart,
    wishlist,
    cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart: () => setCart([]),
    toggleWishlist,
    isWishlisted: id => wishlist.includes(id),
  }), [cart, wishlist]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error('useStore must be used inside StoreProvider');
  return value;
}

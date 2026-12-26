import { createContext, useContext, useMemo, useCallback, useState } from 'react';
import type { ReactNode } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { CartItem } from '../types';
import { products } from '../data/products';

interface Toast {
  id: number;
  message: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  cartCount: number;
  addToCart: (productId: string, qty?: number) => void;
  decrementFromCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  getCartQuantity: (productId: string) => number;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  cartItemsDetailed: Array<CartItem & { name: string; price: number; image: string }>;
  cartTotal: number;
  cartPulse: number;
  toasts: Toast[];
  showToast: (message: string) => void;
  dismissToast: (id: number) => void;
  isCartOpen: boolean;
  setIsCartOpen: (v: boolean) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useLocalStorage<CartItem[]>('narnee_cart', []);
  const [wishlist, setWishlist] = useLocalStorage<string[]>('narnee_wishlist', []);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartPulse, setCartPulse] = useState(0);

  const showToast = useCallback((message: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message }]);
    window.setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 2600);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const addToCart = useCallback((productId: string, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      if (existing) {
        return prev.map((i) => i.productId === productId ? { ...i, quantity: i.quantity + qty } : i);
      }
      return [...prev, { productId, quantity: qty }];
    });
    setCartPulse((n) => n + 1);
  }, [setCart]);

  const decrementFromCart = useCallback((productId: string) => {
    setCart((prev) =>
      prev
        .map((i) => (i.productId === productId ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0)
    );
  }, [setCart]);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  }, [setCart]);

  const getCartQuantity = useCallback(
    (productId: string) => cart.find((i) => i.productId === productId)?.quantity ?? 0,
    [cart]
  );

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const p = products.find((x) => x.id === productId);
      if (exists) {
        showToast(p ? `Removed from wishlist` : 'Removed from wishlist');
        return prev.filter((id) => id !== productId);
      }
      showToast(p ? `Saved to wishlist` : 'Saved to wishlist');
      return [...prev, productId];
    });
  }, [setWishlist, showToast]);

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.quantity, 0), [cart]);

  const cartItemsDetailed = useMemo(() => {
    return cart.map((item) => {
      const p = products.find((x) => x.id === item.productId);
      return {
        ...item,
        name: p?.name ?? 'Product',
        price: p?.price ?? 0,
        image: p?.image ?? '',
      };
    });
  }, [cart]);

  const cartTotal = useMemo(() => cartItemsDetailed.reduce((s, i) => s + i.price * i.quantity, 0), [cartItemsDetailed]);

  const value: StoreContextValue = {
    cart, wishlist, cartCount, addToCart, decrementFromCart, removeFromCart, getCartQuantity, toggleWishlist, isWishlisted,
    cartItemsDetailed, cartTotal, cartPulse, toasts, showToast, dismissToast, isCartOpen, setIsCartOpen,
    searchQuery, setSearchQuery,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useLocalState } from './hooks.js';

const StoreCtx = createContext(null);

export const inr = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
export const off = (p) => Math.round(((p.mrp - p.price) / p.mrp) * 100);

export function StoreProvider({ children }) {
  // cart lines keep a snapshot of the product for display; the server re-prices every order.
  const [cart, setCart] = useLocalState('aranya.cart.v1', []);
  const [wish, setWish] = useLocalState('aranya.wish.v1', []);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const notify = useCallback((text, img) => {
    const id = Date.now();
    setToast({ id, text, img });
    setTimeout(() => setToast((t) => (t && t.id === id ? null : t)), 2600);
  }, []);

  const add = useCallback(
    (p, qty = 1) => {
      setCart((c) => {
        const found = c.find((l) => l.slug === p.slug);
        if (found) return c.map((l) => (l.slug === p.slug ? { ...l, qty: Math.min(10, l.qty + qty) } : l));
        return [...c, { slug: p.slug, name: p.name, price: p.price, image: p.images[0], color: p.color, qty }];
      });
      notify(`${p.name} added to your cart`, p.images[0]);
    },
    [setCart, notify]
  );
  const setQty = (slug, qty) =>
    setCart((c) => (qty <= 0 ? c.filter((l) => l.slug !== slug) : c.map((l) => (l.slug === slug ? { ...l, qty: Math.min(10, qty) } : l))));
  const clear = () => setCart([]);
  const toggleWish = (p) =>
    setWish((w) => {
      if (w.some((x) => x.slug === p.slug)) {
        notify('Removed from wishlist');
        return w.filter((x) => x.slug !== p.slug);
      }
      notify('Saved to wishlist', p.images[0]);
      return [...w, { slug: p.slug, name: p.name, price: p.price, mrp: p.mrp, images: p.images, color: p.color, category: p.category }];
    });

  const value = useMemo(
    () => ({
      cart, wish, cartOpen, toast,
      count: cart.reduce((s, l) => s + l.qty, 0),
      subtotal: cart.reduce((s, l) => s + l.qty * l.price, 0),
      add, setQty, clear, toggleWish,
      inWish: (slug) => wish.some((x) => x.slug === slug),
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      notify
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cart, wish, cartOpen, toast, add, notify]
  );
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export const useStore = () => useContext(StoreCtx);

import { useEffect } from 'react';
import Icon from './Icon.jsx';
import { go } from '../lib/hooks.js';
import { inr, useStore } from '../lib/store.jsx';

export const FREE_DELIVERY = 25000;

export default function CartDrawer() {
  const { cart, cartOpen, closeCart, setQty, subtotal } = useStore();

  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e) => e.key === 'Escape' && closeCart();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cartOpen, closeCart]);

  // close the drawer when the page changes
  useEffect(() => {
    window.addEventListener('hashchange', closeCart);
    return () => window.removeEventListener('hashchange', closeCart);
  }, [closeCart]);

  const left = Math.max(0, FREE_DELIVERY - subtotal);
  return (
    <div className={`drawer-wrap ${cartOpen ? 'open' : ''}`} aria-hidden={!cartOpen}>
      <div className="drawer-backdrop" onClick={closeCart} />
      <aside className="drawer" role="dialog" aria-label="Shopping cart">
        <div className="drawer-head">
          <h2>Your cart</h2>
          <button className="icon-btn" onClick={closeCart} aria-label="Close cart">
            <Icon name="close" />
          </button>
        </div>
        {cart.length > 0 && (
          <div className="ship-meter">
            <p>{left > 0 ? <>Add <b>{inr(left)}</b> more for free delivery</> : <>You have <b>free delivery</b></>}</p>
            <div className="meter">
              <i style={{ width: `${Math.min(100, (subtotal / FREE_DELIVERY) * 100)}%` }} />
            </div>
          </div>
        )}
        <div className="drawer-body">
          {cart.length === 0 ? (
            <div className="empty">
              <div className="empty-art">
                <Icon name="bag" size={40} stroke={1.2} />
              </div>
              <p>Your cart is empty.</p>
              <button className="btn btn-gold" onClick={() => { closeCart(); go('/shop'); }}>
                Browse the collection
              </button>
            </div>
          ) : (
            cart.map((l) => (
              <div className="cart-line" key={l.slug}>
                <a href={`#/product/${l.slug}`} onClick={closeCart}>
                  <img src={l.image} alt={l.name} />
                </a>
                <div>
                  <h4>{l.name}</h4>
                  <p className="muted small">{l.color}</p>
                  <div className="qty small-qty">
                    <button onClick={() => setQty(l.slug, l.qty - 1)} aria-label="Less"><Icon name="minus" size={14} /></button>
                    <span>{l.qty}</span>
                    <button onClick={() => setQty(l.slug, l.qty + 1)} aria-label="More"><Icon name="plus" size={14} /></button>
                  </div>
                </div>
                <div className="line-end">
                  <b>{inr(l.price * l.qty)}</b>
                  <button className="link-btn" onClick={() => setQty(l.slug, 0)}>Remove</button>
                </div>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="drawer-foot">
            <div className="row-between">
              <span>Subtotal</span>
              <b>{inr(subtotal)}</b>
            </div>
            <button className="btn btn-gold wide" onClick={() => { closeCart(); go('/checkout'); }}>
              Checkout <Icon name="arrow" size={18} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

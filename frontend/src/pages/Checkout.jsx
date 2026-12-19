import { useState } from 'react';
import { FREE_DELIVERY } from '../components/CartDrawer.jsx';
import Icon from '../components/Icon.jsx';
import { api } from '../lib/api.js';
import { inr, useStore } from '../lib/store.jsx';

const FIELDS = [
  ['name', 'Full name', 'text', 'name'],
  ['phone', 'Phone', 'tel', 'tel'],
  ['email', 'Email (optional)', 'email', 'email'],
  ['address', 'Address', 'text', 'street-address'],
  ['city', 'City', 'text', 'address-level2'],
  ['pincode', 'PIN code', 'text', 'postal-code']
];

export default function Checkout() {
  const { cart, subtotal, clear, setQty } = useStore();
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', city: '', pincode: '' });
  const [code, setCode] = useState('');
  const [coupon, setCoupon] = useState(null);
  const [couponErr, setCouponErr] = useState('');
  const [state, setState] = useState({ busy: false, error: '', fields: [], order: null });

  const discount = coupon ? Math.round((subtotal * coupon.percent) / 100) : 0;
  const delivery = subtotal - discount >= FREE_DELIVERY || subtotal === 0 ? 0 : 999;
  const total = subtotal - discount + delivery;

  const apply = async () => {
    setCouponErr('');
    try {
      setCoupon(await api.coupon(code));
    } catch (e) {
      setCoupon(null);
      setCouponErr(e.message);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setState((s) => ({ ...s, busy: true, error: '', fields: [] }));
    try {
      const order = await api.order({ items: cart.map((l) => ({ slug: l.slug, qty: l.qty })), customer: form, coupon: coupon?.code || '' });
      clear();
      setState({ busy: false, error: '', fields: [], order });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setState({ busy: false, error: err.message, fields: /check: (.*)/.exec(err.message)?.[1].split(', ') || [], order: null });
    }
  };

  if (state.order) {
    const o = state.order;
    return (
      <div className="page container pad-top">
        <div className="success">
          <div className="success-badge"><Icon name="check" size={40} stroke={2.4} /></div>
          <h1>Thank you, {o.customer.name.split(' ')[0]}!</h1>
          <p className="muted">Order <b>{o.id}</b> is placed. Pay {inr(o.total)} in cash when it arrives.</p>
          <div className="receipt">
            {o.lines.map((l) => <div key={l.slug} className="row-between"><span>{l.qty} × {l.name}</span><b>{inr(l.total)}</b></div>)}
            {o.discount > 0 && <div className="row-between"><span>Discount ({o.coupon})</span><b>−{inr(o.discount)}</b></div>}
            <div className="row-between"><span>Delivery</span><b>{o.delivery ? inr(o.delivery) : 'Free'}</b></div>
            <div className="row-between total"><span>Total</span><b>{inr(o.total)}</b></div>
          </div>
          <a href="#/shop" className="btn btn-gold">Keep shopping</a>
        </div>
      </div>
    );
  }

  if (!cart.length) {
    return (
      <div className="page container pad-top">
        <div className="empty"><div className="empty-art"><Icon name="bag" size={40} stroke={1.2} /></div><p>Your cart is empty.</p><a href="#/shop" className="btn btn-gold">Browse the collection</a></div>
      </div>
    );
  }

  return (
    <div className="page container pad-top">
      <p className="crumbs"><a href="#/">Home</a> / <span>Checkout</span></p>
      <h1 className="page-title">Checkout</h1>
      <div className="checkout-grid">
        <form className="card form" onSubmit={submit} noValidate>
          <h3>Delivery details</h3>
          <div className="form-grid">
            {FIELDS.map(([k, label, type, ac]) => (
              <label key={k} className={`field ${k === 'address' ? 'full' : ''} ${state.fields.includes(k) ? 'bad' : ''}`}>
                <input type={type} value={form[k]} autoComplete={ac} placeholder=" " onChange={(e) => setForm({ ...form, [k]: e.target.value })} />
                <span>{label}</span>
              </label>
            ))}
          </div>
          <div className="pay-box">
            <Icon name="cash" size={22} />
            <div><b>Cash on delivery</b><p className="muted small">Pay when your furniture arrives.</p></div>
          </div>
          {state.error && <p className="form-error">{state.error}</p>}
          <button className="btn btn-gold wide" disabled={state.busy}>{state.busy ? 'Placing order…' : `Place order · ${inr(total)}`}</button>
        </form>
        <aside className="card summary">
          <h3>Order summary</h3>
          {cart.map((l) => (
            <div className="sum-line" key={l.slug}>
              <img src={l.image} alt="" />
              <div><b>{l.name}</b><p className="muted small">Qty {l.qty} · <button type="button" className="link-btn" onClick={() => setQty(l.slug, 0)}>remove</button></p></div>
              <b>{inr(l.price * l.qty)}</b>
            </div>
          ))}
          <div className="coupon">
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Coupon code" aria-label="Coupon code" />
            <button type="button" className="btn btn-ghost" onClick={apply}>Apply</button>
          </div>
          {coupon && <p className="ok small"><Icon name="check" size={14} /> {coupon.code}: {coupon.label}</p>}
          {couponErr && <p className="form-error">{couponErr}</p>}
          <div className="row-between"><span>Subtotal</span><b>{inr(subtotal)}</b></div>
          {discount > 0 && <div className="row-between"><span>Discount</span><b>−{inr(discount)}</b></div>}
          <div className="row-between"><span>Delivery</span><b>{delivery ? inr(delivery) : 'Free'}</b></div>
          <div className="row-between total"><span>Total</span><b>{inr(total)}</b></div>
        </aside>
      </div>
    </div>
  );
}

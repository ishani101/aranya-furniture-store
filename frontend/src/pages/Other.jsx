import { STORE } from '../lib/storeInfo.js';
import { useState } from 'react';
import Icon from '../components/Icon.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { api } from '../lib/api.js';
import { useReveal } from '../lib/hooks.js';
import { useStore } from '../lib/store.jsx';

export function Wishlist() {
  const { wish } = useStore();
  useReveal(wish.length);
  return (
    <div className="page container pad-top">
      <p className="crumbs"><a href="#/">Home</a> / <span>Wishlist</span></p>
      <h1 className="page-title">Your wishlist</h1>
      {wish.length ? (
        <div className="grid">{wish.map((p, i) => <ProductCard key={p.slug} p={p} index={i} />)}</div>
      ) : (
        <div className="empty"><div className="empty-art"><Icon name="heart" size={40} stroke={1.2} /></div><p>Tap the heart on any piece to save it here.</p><a href="#/shop" className="btn btn-gold">Browse the collection</a></div>
      )}
    </div>
  );
}

export function About() {
  useReveal('about');
  return (
    <div className="page">
      <section className="about-hero">
        <img src="/media/rooms/living.webp" alt="An ARANYA living room" />
        <div className="container about-copy" data-reveal>
          <p className="eyebrow">Our story</p>
          <h1>Made for <em>slow</em> living.</h1>
          <p>ARANYA means “of the forest”. We design furniture and interiors with soft curves, warm wood, bouclé and built-in light, so every room feels calm and welcoming.</p>
        </div>
      </section>
      <section className="section container values">
        {[
          ['Light built in', 'LED-lit shelves, mirrors, headboards and mandirs.', 'cube'],
          ['Soft, lasting shapes', 'Rounded edges and deep seats that stay comfortable for years.', 'heart'],
          ['Simple buying', 'Clear prices, cash on delivery and free delivery over ₹25,000.', 'cash']
        ].map(([t, s, ic], i) => (
          <div className="value" key={t} data-reveal style={{ '--d': `${i * 100}ms` }}>
            <div className="promise-icon"><Icon name={ic} size={24} /></div>
            <h3>{t}</h3>
            <p className="muted">{s}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [state, setState] = useState({ busy: false, error: '', done: false });
  const submit = async (e) => {
    e.preventDefault();
    setState({ busy: true, error: '', done: false });
    try {
      await api.contact(form);
      setState({ busy: false, error: '', done: true });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setState({ busy: false, error: err.message, done: false });
    }
  };
  return (
    <div className="page container pad-top">
      <p className="crumbs"><a href="#/">Home</a> / <span>Contact</span></p>
      <div className="contact-grid">
        <div>
          <h1 className="page-title">Let’s talk <em>furniture</em></h1>
          <p className="muted">Questions about a piece, delivery or an order? Send us a message.</p>
          <ul className="perks">
            <li><Icon name="mail" size={18} /> <a href={`mailto:${STORE.email}`}>{STORE.email}</a></li>
            <li><Icon name="phone" size={18} /> <a href={`tel:${STORE.phone.replace(/\s/g, '')}`}>{STORE.phone}</a></li>
            <li><Icon name="pin" size={18} /> {STORE.address} · {STORE.hours}</li>
          </ul>
        </div>
        <form className="card form" onSubmit={submit} noValidate>
          {state.done && <p className="ok"><Icon name="check" size={16} /> Thanks! Your message has been sent.</p>}
          <label className="field"><input value={form.name} placeholder=" " onChange={(e) => setForm({ ...form, name: e.target.value })} /><span>Your name</span></label>
          <label className="field"><input type="email" value={form.email} placeholder=" " onChange={(e) => setForm({ ...form, email: e.target.value })} /><span>Email</span></label>
          <label className="field"><textarea rows={5} value={form.message} placeholder=" " onChange={(e) => setForm({ ...form, message: e.target.value })} /><span>Message</span></label>
          {state.error && <p className="form-error">{state.error}</p>}
          <button className="btn btn-gold wide" disabled={state.busy}>{state.busy ? 'Sending…' : 'Send message'}</button>
        </form>
      </div>
    </div>
  );
}

export function NotFound() {
  return (
    <div className="page container pad-top">
      <div className="empty"><h1 className="page-title">Page not found</h1><a href="#/" className="btn btn-gold">Back to home</a></div>
    </div>
  );
}

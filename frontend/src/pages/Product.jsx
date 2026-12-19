import { useEffect, useState } from 'react';
import Gallery from '../components/Gallery.jsx';
import Icon from '../components/Icon.jsx';
import ProductCard, { LoadError } from '../components/ProductCard.jsx';
import { api } from '../lib/api.js';
import { useAsync, useReveal } from '../lib/hooks.js';
import { inr, off, useStore } from '../lib/store.jsx';

export default function Product({ slug }) {
  const { data, loading, error, retry } = useAsync(() => api.product(slug), [slug]);
  const { add, toggleWish, inWish, openCart } = useStore();
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('details');
  useEffect(() => { setQty(1); setTab('details'); }, [slug]);
  useReveal(data);

  if (error) return <div className="page container pad-top"><LoadError error={error} retry={retry} /></div>;
  if (loading) return <div className="page container pad-top"><div className="product-skeleton skeleton" /></div>;

  const { product: p, related } = data;
  const liked = inWish(p.slug);
  return (
    <div className="page">
      <div className="container pad-top">
        <p className="crumbs">
          <a href="#/">Home</a> / <a href="#/shop">Shop</a> / <a href={`#/shop?category=${p.category}`}>{p.category}</a> / <span>{p.name}</span>
        </p>
        <div className="product-grid">
          <Gallery product={p} />
          <div className="product-info">
            {p.isNew && <span className="tag tag-new">New arrival</span>}
            <h1>{p.name}</h1>
            <p className="muted">{p.color}</p>
            <div className="product-price">
              <strong>{inr(p.price)}</strong>
              {p.mrp > p.price && (
                <>
                  <s>{inr(p.mrp)}</s>
                  <span className="save">You save {inr(p.mrp - p.price)} ({off(p)}%)</span>
                </>
              )}
            </div>
            <p className="lead">{p.description}</p>
            <div className="buy-row">
              <div className="qty">
                <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Less"><Icon name="minus" size={16} /></button>
                <span>{qty}</span>
                <button onClick={() => setQty(Math.min(10, qty + 1))} aria-label="More"><Icon name="plus" size={16} /></button>
              </div>
              <button className="btn btn-gold grow" onClick={() => { add(p, qty); openCart(); }}>
                <Icon name="bag" size={18} /> Add to cart
              </button>
              <button className={`icon-btn ring ${liked ? 'liked' : ''}`} onClick={() => toggleWish(p)} aria-label="Wishlist">
                <Icon name="heart" />
              </button>
            </div>
            <p className={`stock ${p.stock <= 5 ? 'low' : ''}`}>
              <i /> {p.stock <= 5 ? `Only ${p.stock} left` : 'In stock, ready to ship'}
            </p>
            <div className="tabs">
              {['details', 'delivery'].map((t) => (
                <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t === 'details' ? 'Details' : 'Delivery & payment'}</button>
              ))}
            </div>
            {tab === 'details' ? (
              <dl className="specs">
                <div><dt>Material</dt><dd>{p.material}</dd></div>
                <div><dt>Size (W × D × H)</dt><dd>{p.size}</dd></div>
                <div><dt>Colour</dt><dd>{p.color}</dd></div>
                <div><dt>Category</dt><dd className="cap">{p.category}</dd></div>
              </dl>
            ) : (
              <ul className="perks">
                <li><Icon name="truck" size={18} /> Free delivery on orders over ₹25,000, otherwise ₹999</li>
                <li><Icon name="cash" size={18} /> Pay cash on delivery</li>
                <li><Icon name="return" size={18} /> Members get 10% off with code ARANYA10</li>
              </ul>
            )}
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head split" data-reveal>
              <div>
                <p className="eyebrow">Goes well with</p>
                <h2>You may also <em>like</em></h2>
              </div>
            </div>
            <div className="grid">
              {related.map((r, i) => <ProductCard key={r.slug} p={r} index={i} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

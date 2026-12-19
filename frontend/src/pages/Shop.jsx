import { useEffect, useState } from 'react';
import Icon from '../components/Icon.jsx';
import ProductCard, { CardSkeleton, LoadError } from '../components/ProductCard.jsx';
import { api } from '../lib/api.js';
import { go, useAsync, useReveal } from '../lib/hooks.js';

const PRICES = [
  ['', '', 'Any price'],
  ['', '10000', 'Under ₹10,000'],
  ['10000', '25000', '₹10,000 – ₹25,000'],
  ['25000', '50000', '₹25,000 – ₹50,000'],
  ['50000', '', 'Over ₹50,000']
];

export default function Shop({ params }) {
  const category = params.category || 'all';
  const [sort, setSort] = useState(params.sort || '');
  const [price, setPrice] = useState(0);
  const [q, setQ] = useState(params.q || '');
  useEffect(() => setQ(params.q || ''), [params.q]);

  const cats = useAsync(() => api.categories(), []);
  const [min, max] = PRICES[price];
  const query = { category, sort, min, max, q: params.q || '', tag: params.tag || '' };
  const { data, loading, error, retry } = useAsync(() => api.products(query), [JSON.stringify(query)]);
  useReveal(data);

  const setCat = (id) => go(`/shop${id === 'all' ? '' : `?category=${id}`}`);
  const title = params.tag === 'new' ? 'New arrivals' : category === 'all' ? 'All furniture' : cats.data?.find((c) => c.id === category)?.name || 'Shop';

  return (
    <div className="page shop">
      <section className="page-hero">
        <div className="container">
          <p className="crumbs"><a href="#/">Home</a> / <span>Shop</span></p>
          <h1>{title}</h1>
          {params.q && <p className="muted">Results for “{params.q}”</p>}
        </div>
      </section>
      <div className="container shop-layout">
        <aside className="filters">
          <form onSubmit={(e) => { e.preventDefault(); go(`/shop?q=${encodeURIComponent(q.trim())}${category !== 'all' ? `&category=${category}` : ''}`); }} className="filter-search">
            <Icon name="search" size={17} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search" />
          </form>
          <h4>Category</h4>
          <div className="chips">
            <button className={category === 'all' ? 'on' : ''} onClick={() => setCat('all')}>All</button>
            {(cats.data || []).map((c) => (
              <button key={c.id} className={category === c.id ? 'on' : ''} onClick={() => setCat(c.id)}>
                {c.name} <small>{c.count}</small>
              </button>
            ))}
          </div>
          <h4>Price</h4>
          <div className="radio-list">
            {PRICES.map((p, i) => (
              <label key={i} className={price === i ? 'on' : ''}>
                <input type="radio" name="price" checked={price === i} onChange={() => setPrice(i)} />
                <span>{p[2]}</span>
              </label>
            ))}
          </div>
          {(params.q || params.tag || price || category !== 'all') ? (
            <button className="link-btn" onClick={() => { setPrice(0); go('/shop'); }}>Clear all filters</button>
          ) : null}
        </aside>
        <div>
          <div className="shop-bar">
            <span className="muted">{loading ? 'Loading…' : `${data?.length || 0} pieces`}</span>
            <label className="select">
              Sort
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="">Recommended</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="discount">Biggest saving</option>
                <option value="name">Name A–Z</option>
              </select>
            </label>
          </div>
          {error ? <LoadError error={error} retry={retry} /> : (
            <div className="grid grid-3">
              {loading ? Array.from({ length: 6 }, (_, i) => <CardSkeleton key={i} />) : data.length ? data.map((p, i) => <ProductCard key={p.slug} p={p} index={i} />) : (
                <div className="empty wide-empty">
                  <p>Nothing matches these filters.</p>
                  <button className="btn btn-ghost" onClick={() => { setPrice(0); go('/shop'); }}>Show everything</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

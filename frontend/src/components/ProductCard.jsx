import Icon from './Icon.jsx';
import { useTilt } from '../lib/hooks.js';
import { inr, off, useStore } from '../lib/store.jsx';

/** A 3D tilt card. Hovering swaps to the second photo and lifts the card. */
export default function ProductCard({ p, index = 0 }) {
  const ref = useTilt(7);
  const { add, toggleWish, inWish } = useStore();
  const liked = inWish(p.slug);
  return (
    <article className="pcard" ref={ref} data-reveal style={{ '--d': `${(index % 4) * 80}ms` }}>
      <a href={`#/product/${p.slug}`} className="pcard-media" aria-label={p.name}>
        <img src={p.images[0]} alt={p.name} loading="lazy" className={p.images[1] ? 'img-a' : 'img-solo'} />
        {p.images[1] && <img src={p.images[1]} alt="" loading="lazy" className="img-b" aria-hidden="true" />}
        <span className="pcard-view">View details <Icon name="arrow" size={15} /></span>
        <span className="pcard-glare" />
        <span className="pcard-tags">
          {p.isNew && <i className="tag tag-new">New</i>}
          {p.mrp > p.price && <i className="tag">-{off(p)}%</i>}
        </span>
      </a>
      <button className={`wish ${liked ? 'on' : ''}`} onClick={() => toggleWish(p)} aria-label={liked ? 'Remove from wishlist' : 'Save to wishlist'}>
        <Icon name="heart" size={18} />
      </button>
      <div className="pcard-body">
        <p className="pcard-cat">{p.category}</p>
        <h3>
          <a href={`#/product/${p.slug}`}>{p.name}</a>
        </h3>
        <p className="pcard-color">{p.color}</p>
        <div className="pcard-foot">
          <div className="price">
            <strong>{inr(p.price)}</strong>
            {p.mrp > p.price && <s>{inr(p.mrp)}</s>}
          </div>
          <button className="add-btn" onClick={() => add(p)} aria-label={`Add ${p.name} to cart`}>
            <Icon name="plus" size={18} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function CardSkeleton() {
  return (
    <div className="pcard skeleton">
      <div className="pcard-media" />
      <div className="pcard-body">
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

export function LoadError({ error, retry }) {
  // A missing product will not appear by retrying, so send the visitor back to the shop instead.
  if (error?.status === 404) {
    return (
      <div className="load-error">
        <Icon name="search" size={28} />
        <p>This piece is not in our collection any more.</p>
        <a className="btn btn-gold" href="#/shop">Browse the collection</a>
      </div>
    );
  }
  return (
    <div className="load-error">
      <Icon name="rotate" size={28} />
      <p>{error?.message || 'We could not load this.'}</p>
      <button className="btn btn-ghost" onClick={retry}>
        Try again
      </button>
    </div>
  );
}

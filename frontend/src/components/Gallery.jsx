import { useState } from 'react';
import Icon from './Icon.jsx';

/** Product gallery: big photo with a zoom lens on hover, plus thumbnails when there is more than one photo. */
export default function Gallery({ product }) {
  const [i, setI] = useState(0);
  const [lens, setLens] = useState(null);
  const total = product.images.length;

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setLens({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };

  return (
    <div className="gallery">
      <div className="gallery-main">
        <div className="zoom" onPointerMove={onMove} onPointerLeave={() => setLens(null)}>
          <div className="zoom-bg" style={{ backgroundImage: `url(${product.images[i]})` }} />
          <img key={i} src={product.images[i]} alt={`${product.name}${total > 1 ? `, photo ${i + 1}` : ''}`} className="fade-img" />
          {lens && (
            <div className="zoom-lens" style={{ backgroundImage: `url(${product.images[i]})`, backgroundPosition: `${lens.x}% ${lens.y}%`, left: `${lens.x}%`, top: `${lens.y}%` }} />
          )}
          <span className="zoom-hint"><Icon name="zoom" size={15} /> Hover to zoom</span>
        </div>
        {total > 1 && (
          <>
            <button className="gal-nav prev" onClick={() => setI((i + total - 1) % total)} aria-label="Previous photo"><Icon name="left" /></button>
            <button className="gal-nav next" onClick={() => setI((i + 1) % total)} aria-label="Next photo"><Icon name="right" /></button>
          </>
        )}
      </div>
      {total > 1 && (
        <div className="thumbs">
          {product.images.map((src, n) => (
            <button key={src} className={n === i ? 'on' : ''} onClick={() => setI(n)} aria-label={`Photo ${n + 1}`}>
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

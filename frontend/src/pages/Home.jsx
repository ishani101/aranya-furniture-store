import { useEffect, useRef, useState } from 'react';
import Icon from '../components/Icon.jsx';
import ProductCard, { CardSkeleton, LoadError } from '../components/ProductCard.jsx';
import { api } from '../lib/api.js';
import { go, useAsync, useReveal, useScrollProgress, useTilt } from '../lib/hooks.js';
import { inr } from '../lib/store.jsx';

const pic = (slug) => `/media/products/${slug}.webp`;

// Photos on the rotating 3D ring in the hero
const RING = [
  ['moonlit-cloud-bed', 'Moonlit Cloud Bed'],
  ['crescent-sofa', 'Crescent Sofa'],
  ['pebble-mirror-vanity', 'Pebble Vanity'],
  ['tree-of-life-mandir', 'Tree of Life Mandir'],
  ['seashell-chair', 'Seashell Chair'],
  ['wave-bookcase', 'Wave Bookcase'],
  ['eclipse-tv-unit', 'Eclipse TV Unit'],
  ['lumiere-dining-set', 'Lumière Dining']
];

function Hero() {
  const video = useRef(null);
  const stage = useRef(null);
  const [playing, setPlaying] = useState(true);

  // the ring and the video follow the pointer in 3D
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const on = (e) => {
      el.style.setProperty('--px', (e.clientX / window.innerWidth - 0.5).toFixed(3));
      el.style.setProperty('--py', (e.clientY / window.innerHeight - 0.5).toFixed(3));
    };
    window.addEventListener('pointermove', on);
    return () => window.removeEventListener('pointermove', on);
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) { v.play(); setPlaying(true); } else { v.pause(); setPlaying(false); }
  };

  const words = ['Interiors', 'that', 'glow,', 'made', 'for', 'living.'];
  return (
    <section className="hero" ref={stage}>
      <video ref={video} className="hero-video" src="/media/film/showroom.mp4" poster="/media/film/poster.jpg"
        autoPlay muted loop playsInline aria-hidden="true" />
      <div className="hero-shade" />
      <div className="hero-grain" />
      <div className="container hero-in">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="dot" /> New season collection · 2026</p>
          <h1 className="hero-title">
            {words.map((w, i) => (
              <span key={i} className={`word ${w === 'glow,' ? 'gold' : ''}`} style={{ '--i': i }}>
                <span>{w}</span>
              </span>
            ))}
          </h1>
          <p className="hero-sub">Curved sofas, glowing beds, lit wardrobes, mandirs and modular kitchens. Warm light and soft shapes for every room of your home.</p>
          <div className="hero-cta">
            <a href="#/shop" className="btn btn-gold">Shop the collection <Icon name="arrow" size={18} /></a>
            <a href="#rooms" className="btn btn-glass" onClick={(e) => { e.preventDefault(); document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' }); }}>
              <Icon name="cube" size={18} /> Explore rooms
            </a>
          </div>
          <div className="hero-stats">
            <div><b>55</b><span>designs</span></div>
            <div><b>9</b><span>categories</span></div>
            <div><b>COD</b><span>pay on delivery</span></div>
          </div>
        </div>
        <div className="orbit-stage" aria-label="Featured designs">
          <div className="orbit">
            {RING.map(([slug, name], i) => (
              <a key={slug} href={`#/product/${slug}`} className="orbit-card" style={{ '--i': i, '--n': RING.length }}>
                <img src={pic(slug)} alt={name} />
                <span>{name}</span>
              </a>
            ))}
          </div>
          <div className="orbit-floor" />
        </div>
      </div>
      <button className="video-toggle" onClick={toggle} aria-label={playing ? 'Pause the film' : 'Play the film'}>
        <Icon name={playing ? 'pause' : 'play'} size={16} />
        <span>{playing ? 'Pause film' : 'Play film'}</span>
      </button>
      <a href="#categories" className="scroll-cue" onClick={(e) => { e.preventDefault(); document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' }); }} aria-label="Scroll down">
        <i />
      </a>
    </section>
  );
}

function Marquee() {
  const items = ['Curved sofas', 'Glowing beds', 'Lit wardrobes', 'Dressing tables', 'TV walls', 'Mandirs', 'Dining sets', 'Modular kitchens'];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...items, ...items].map((t, i) => <span key={i}>{t} <i>✦</i></span>)}
      </div>
    </div>
  );
}

function CategoryTile({ c, i }) {
  const ref = useTilt(9);
  return (
    <a href={`#/shop?category=${c.id}`} className="cat-tile" ref={ref} data-reveal style={{ '--d': `${(i % 3) * 80}ms` }}>
      <div className="cat-img"><img src={c.cover} alt={c.name} loading="lazy" /></div>
      <div className="cat-info">
        <h3>{c.name}</h3>
        <p>{c.blurb}</p>
        <span className="cat-count">{c.count} designs <Icon name="arrow" size={16} /></span>
      </div>
      <span className="cat-shine" />
    </a>
  );
}

function Categories() {
  const { data, loading, error, retry } = useAsync(() => api.categories(), []);
  useReveal(data);
  return (
    <section className="section" id="categories">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Shop by room</p>
          <h2>Find your <em>piece</em></h2>
        </div>
        {error ? <LoadError error={error} retry={retry} /> : (
          <div className="cat-grid">
            {loading ? Array.from({ length: 9 }, (_, i) => <div key={i} className="cat-tile skeleton" />) : data.map((c, i) => <CategoryTile key={c.id} c={c} i={i} />)}
          </div>
        )}
      </div>
    </section>
  );
}

function ProductRow({ title, eyebrow, params, link }) {
  const { data, loading, error, retry } = useAsync(() => api.products(params), [JSON.stringify(params)]);
  useReveal(data);
  return (
    <section className="section">
      <div className="container">
        <div className="section-head split" data-reveal>
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2>{title}</h2>
          </div>
          <a href={link} className="btn btn-ghost">View all <Icon name="arrow" size={18} /></a>
        </div>
        {error ? <LoadError error={error} retry={retry} /> : (
          <div className="grid">
            {loading ? Array.from({ length: 4 }, (_, i) => <CardSkeleton key={i} />) : data.slice(0, 8).map((p, i) => <ProductCard key={p.slug} p={p} index={i} />)}
          </div>
        )}
      </div>
    </section>
  );
}

// Hover (or tap) a panel and it opens up in 3D
const ROOMS = [
  ['/media/rooms/living.webp', 'Living room', 'Bouclé curves and warm wood', 'living'],
  ['/media/products/solace-bed.webp', 'Bedroom', 'Lit panels and soft headboards', 'bedroom'],
  ['/media/rooms/zen-lounge.webp', 'Zen lounge', 'Low seating, slatted ceilings', 'decor'],
  ['/media/products/lumiere-dining-set.webp', 'Dining', 'Marble, glass and pendants', 'dining'],
  ['/media/rooms/garden-lounge.webp', 'Garden lounge', 'Daylight and greenery', 'living'],
  ['/media/rooms/foyer.webp', 'Foyer', 'Arches and a warm welcome', 'storage']
];

function Rooms() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section rooms-section" id="rooms">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Room inspiration</p>
          <h2>Step <em>inside</em></h2>
          <p className="muted center">Hover a room to open it, then shop the look.</p>
        </div>
        <div className="rooms" data-reveal>
          {ROOMS.map(([src, name, line, cat], i) => (
            <a key={name} href={`#/shop?category=${cat}`} className={`room ${open === i ? 'open' : ''}`}
              onPointerEnter={() => setOpen(i)} onFocus={() => setOpen(i)}
              onClick={(e) => { if (open !== i) { e.preventDefault(); setOpen(i); } }}
              style={{ '--k': i - open }}>
              <img src={src} alt={name} loading="lazy" />
              <div className="room-cap">
                <span className="room-no">0{i + 1}</span>
                <h3>{name}</h3>
                <p>{line}</p>
                <span className="room-cta">Shop the look <Icon name="arrow" size={16} /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// Three columns that slide at different speeds as you scroll
const LOOK = [
  ['tree-of-life-mandir', 'octa-dressing-station', 'marble-glow-tv-wall', 'rose-shell-chair'],
  ['wave-bookcase', 'moonlit-cloud-bed', 'gold-tier-plant-stand', 'atelier-wardrobe'],
  ['glow-vanity', 'crescent-plant-stand', 'moon-book-nook', 'ripple-wardrobe']
];

function Lookbook() {
  const [ref, p] = useScrollProgress();
  return (
    <section className="section lookbook" ref={ref}>
      <div className="container look-grid">
        <div className="look-copy" data-reveal>
          <p className="eyebrow">Lookbook</p>
          <h2>Light is part of the <em>design</em>.</h2>
          <p className="muted">LED-lit shelves, glowing mirrors and backlit mandirs turn furniture into the mood of a room. Scroll and watch the lookbook move.</p>
          <a href="#/shop?category=storage" className="btn btn-gold">Shop lit storage <Icon name="arrow" size={18} /></a>
        </div>
        <div className="look-cols" style={{ '--p': p }}>
          {LOOK.map((col, c) => (
            <div className="look-col" key={c} style={{ '--speed': c === 1 ? -1 : 1 }}>
              {col.map((slug) => (
                <a key={slug} href={`#/product/${slug}`} className="look-item">
                  <img src={pic(slug)} alt={slug.replace(/-/g, ' ')} loading="lazy" />
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Coverflow() {
  const { data, loading, error, retry } = useAsync(() => api.products({ tag: 'featured' }), []);
  const [active, setActive] = useState(3);
  const [paused, setPaused] = useState(false);
  const list = data || [];
  useEffect(() => {
    if (paused || list.length < 2) return;
    const t = setInterval(() => setActive((a) => (a + 1) % list.length), 3800);
    return () => clearInterval(t);
  }, [paused, list.length]);

  return (
    <section className="section coverflow-section" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Featured pieces</p>
          <h2>The <em>signature</em> edit</h2>
        </div>
      </div>
      {error ? <div className="container"><LoadError error={error} retry={retry} /></div> : loading ? <div className="coverflow" /> : (
        <>
          <div className="coverflow">
            {list.map((p, i) => {
              let d = i - active;
              if (d > list.length / 2) d -= list.length;
              if (d < -list.length / 2) d += list.length;
              const abs = Math.abs(d);
              return (
                <a key={p.slug} href={i === active ? `#/product/${p.slug}` : undefined} className={`cf-item ${i === active ? 'active' : ''}`}
                  onClick={(e) => { if (i !== active) { e.preventDefault(); setActive(i); } }}
                  style={{ '--d': d, '--abs': abs, zIndex: 20 - abs, opacity: abs > 3 ? 0 : 1 }}>
                  <img src={p.images[0]} alt={p.name} loading="lazy" />
                  <div className="cf-cap">
                    <h3>{p.name}</h3>
                    <p>{inr(p.price)} <s>{inr(p.mrp)}</s></p>
                  </div>
                </a>
              );
            })}
          </div>
          <div className="cf-controls">
            <button className="icon-btn ring" onClick={() => setActive((active + list.length - 1) % list.length)} aria-label="Previous"><Icon name="left" /></button>
            <div className="dots">
              {list.map((p, i) => <button key={p.slug} className={i === active ? 'on' : ''} onClick={() => setActive(i)} aria-label={p.name} />)}
            </div>
            <button className="icon-btn ring" onClick={() => setActive((active + 1) % list.length)} aria-label="Next"><Icon name="right" /></button>
          </div>
        </>
      )}
    </section>
  );
}

function FilmBand() {
  return (
    <section className="film-band" data-reveal>
      <video src="/media/film/showroom.mp4" poster="/media/film/poster.jpg" autoPlay muted loop playsInline aria-hidden="true" />
      <div className="film-copy">
        <p className="eyebrow">Showroom film</p>
        <h2>Walk through our rooms.</h2>
        <p>Living rooms, bedrooms, dining and TV walls: a short film of the collection, room by room.</p>
        <button className="btn btn-gold" onClick={() => go('/shop')}>Browse all designs <Icon name="arrow" size={18} /></button>
      </div>
    </section>
  );
}

function Promise3D() {
  const [ref, p] = useScrollProgress();
  const items = [
    ['truck', 'Free delivery', 'On orders over ₹25,000'],
    ['cash', 'Cash on delivery', 'Pay when it arrives'],
    ['shield', 'Custom sizes', 'Wardrobes, kitchens and TV walls made to fit'],
    ['return', 'Members save 10%', 'Code ARANYA10 at checkout']
  ];
  return (
    <section className="section promise" ref={ref}>
      <div className="container promise-grid" style={{ '--p': p }}>
        {items.map(([icon, t, s], i) => (
          <div className="promise-card" key={t} style={{ '--i': i }}>
            <div className="promise-icon"><Icon name={icon} size={26} /></div>
            <h4>{t}</h4>
            <p className="muted small">{s}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  useReveal('home');
  return (
    <>
      <Hero />
      <Marquee />
      <Categories />
      <ProductRow eyebrow="Just landed" title={<>New <em>arrivals</em></>} params={{ tag: 'new' }} link="#/shop?tag=new" />
      <Rooms />
      <Lookbook />
      <Coverflow />
      <FilmBand />
      <Promise3D />
    </>
  );
}

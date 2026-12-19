import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { useStore } from '../lib/store.jsx';
import { go } from '../lib/hooks.js';

const NAV = [
  ['/', 'Home'],
  ['/shop', 'Shop'],
  ['/shop?category=living', 'Sofas'],
  ['/shop?category=bedroom', 'Bedroom'],
  ['/shop?category=decor', 'Mandir & decor'],
  ['/about', 'Our story'],
  ['/contact', 'Contact']
];

export function Logo() {
  return (
    <a href="#/" className="logo" aria-label="ARANYA home">
      <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">
        <rect x="1" y="1" width="38" height="38" rx="11" className="logo-tile" />
        <path d="M10 29 20 10l10 19" className="logo-a" />
        <path d="M14 23h12" className="logo-bar" />
      </svg>
      <span>ARANYA</span>
    </a>
  );
}

export default function Header({ route }) {
  const { count, wish, openCart } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [q, setQ] = useState('');
  const [bump, setBump] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => setMenu(false), [route.path, route.params.category]);
  useEffect(() => {
    if (!count) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 500);
    return () => clearTimeout(t);
  }, [count]);

  const current = route.path + (route.params.category ? `?category=${route.params.category}` : '');
  const search = (e) => {
    e.preventDefault();
    go(`/shop?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <header className={`header ${scrolled || route.path !== '/' ? 'solid' : ''}`}>
      <div className="header-in">
        <button className="icon-btn only-mobile" aria-label="Menu" onClick={() => setMenu((m) => !m)}>
          <Icon name={menu ? 'close' : 'menu'} />
        </button>
        <Logo />
        <nav className={`nav ${menu ? 'open' : ''}`}>
          {NAV.map(([to, label]) => (
            <a key={to} href={`#${to}`} className={current === to ? 'active' : ''}>
              <span>{label}</span>
            </a>
          ))}
        </nav>
        <form className="search" onSubmit={search} role="search">
          <Icon name="search" size={17} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search sofas, beds, mandirs…" aria-label="Search products" />
        </form>
        <a href="#/wishlist" className="icon-btn" aria-label="Wishlist">
          <Icon name="heart" />
          {wish.length > 0 && <b className="badge">{wish.length}</b>}
        </a>
        <button className={`icon-btn ${bump ? 'bump' : ''}`} aria-label="Cart" onClick={openCart}>
          <Icon name="bag" />
          {count > 0 && <b className="badge">{count}</b>}
        </button>
      </div>
    </header>
  );
}

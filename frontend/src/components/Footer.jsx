import { STORE } from '../lib/storeInfo.js';
import { Logo } from './Header.jsx';
import Icon from './Icon.jsx';
import { useStore } from '../lib/store.jsx';

export function Toast() {
  const { toast } = useStore();
  return (
    <div className={`toast ${toast ? 'show' : ''}`} role="status" aria-live="polite">
      {toast?.img && <img src={toast.img} alt="" />}
      <span>{toast?.text}</span>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow" />
      <div className="container footer-grid">
        <div>
          <Logo />
          <p className="muted">Furniture for slow living. Designed to be lived with, every day, for years.</p>
          <p className="muted small"><Icon name="pin" size={15} /> {STORE.address}</p>
        </div>
        <div>
          <h4>Shop</h4>
          <a href="#/shop?category=living">Sofas & chairs</a>
          <a href="#/shop?category=bedroom">Beds & bedside</a>
          <a href="#/shop?category=dining">Dining</a>
          <a href="#/shop?category=storage">Wardrobes & shelves</a>
          <a href="#/shop?category=tv">TV units</a>
          <a href="#/shop?category=decor">Mandir & decor</a>
          <a href="#/shop?category=kitchen">Modular kitchens</a>
        </div>
        <div>
          <h4>Help</h4>
          <a href="#/contact">Contact us</a>
          <a href="#/about">Our story</a>
          <a href="#/wishlist">Wishlist</a>
          <a href="#/checkout">Checkout</a>
        </div>
        <div>
          <h4>Good to know</h4>
          <p className="muted small"><Icon name="cash" size={15} /> Cash on delivery</p>
          <p className="muted small"><Icon name="truck" size={15} /> Free delivery over ₹25,000</p>
          <p className="muted small"><Icon name="return" size={15} /> Use code ARANYA10 for 10% off</p>
        </div>
      </div>
      <div className="container footer-base">
        <span>© {new Date().getFullYear()} ARANYA</span>
        <span>Photos show styling: decor, plants and flowers are not included unless stated.</span>
      </div>
    </footer>
  );
}

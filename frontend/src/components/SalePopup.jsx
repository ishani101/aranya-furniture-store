import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { api } from '../lib/api.js';

const KEY = 'aranya.popup.seen';

// Opens once per browser session, a moment after the site loads.
// Close with the X, a click on the dark backdrop, or the Esc key.
export default function SalePopup() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [contact, setContact] = useState('');
  const [state, setState] = useState({ busy: false, error: '', code: '' });

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === '1';
    } catch {
      /* ignore */
    }
    if (seen) return;
    const t = setTimeout(() => setOpen(true), 700);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setClosing(true);
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* ignore */
    }
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 380);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    document.body.classList.add('no-scroll');
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
    };
  }, [open]);

  if (!open) return null;

  const submit = async (e) => {
    e.preventDefault();
    const v = contact.trim();
    const body = v.includes('@') ? { email: v } : { phone: v };
    setState({ busy: true, error: '', code: '' });
    try {
      const r = await api.subscribe(body);
      setState({ busy: false, error: '', code: r.code });
    } catch (err) {
      setState({ busy: false, error: err.message, code: '' });
    }
  };

  return (
    <div className={`popup-backdrop ${closing ? 'closing' : ''}`} onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="popup" role="dialog" aria-modal="true" aria-labelledby="popup-title">
        <button className="popup-close" onClick={close} aria-label="Close">
          <Icon name="close" size={20} />
        </button>
        <div className="popup-media">
          <img src="/media/products/moonlit-cloud-bed.webp" alt="Moonlit Cloud Bed with a glowing headboard" />
          <div className="popup-stamp">
            <span>Year-end</span>
            <b>Edit</b>
          </div>
        </div>
        <div className="popup-body">
          <p className="eyebrow">Members get first pick</p>
          <h2 id="popup-title">
            Up to <em>20% off</em>
            <br />+ an extra 10%
          </h2>
          <p className="muted">Sign up with your email or phone and get a code for an extra 10% off your first order.</p>
          {state.code ? (
            <div className="code-box">
              <span>Your code</span>
              <strong>{state.code}</strong>
              <small>Use it at checkout.</small>
              <a href="#/shop" className="btn btn-gold" onClick={close}>
                Start shopping <Icon name="arrow" size={18} />
              </a>
            </div>
          ) : (
            <form onSubmit={submit} className="popup-form">
              <input value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Email or phone number" aria-label="Email or phone number" required />
              <button className="btn btn-gold" disabled={state.busy}>
                {state.busy ? 'Please wait…' : 'Unlock my code'}
              </button>
              {state.error && <p className="form-error">{state.error}</p>}
            </form>
          )}
          <button className="link-btn" onClick={close}>
            No thanks, just browsing
          </button>
        </div>
      </div>
    </div>
  );
}

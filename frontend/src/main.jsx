import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import CartDrawer from './components/CartDrawer.jsx';
import Footer, { Toast } from './components/Footer.jsx';
import Header from './components/Header.jsx';
import SalePopup from './components/SalePopup.jsx';
import { useRoute } from './lib/hooks.js';
import { StoreProvider } from './lib/store.jsx';
import Checkout from './pages/Checkout.jsx';
import Home from './pages/Home.jsx';
import { About, Contact, NotFound, Wishlist } from './pages/Other.jsx';
import Product from './pages/Product.jsx';
import Shop from './pages/Shop.jsx';
import './styles.css';

function Cursor() {
  // a soft brass glow that follows the pointer on desktop
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const el = document.createElement('div');
    el.className = 'cursor-glow';
    document.body.appendChild(el);
    const on = (e) => el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    window.addEventListener('pointermove', on);
    return () => { window.removeEventListener('pointermove', on); el.remove(); };
  }, []);
  return null;
}

function App() {
  const route = useRoute();
  const { path, params } = route;
  let page;
  if (path === '/') page = <Home />;
  else if (path === '/shop') page = <Shop params={params} />;
  else if (path.startsWith('/product/')) page = <Product slug={decodeURIComponent(path.slice(9))} />;
  else if (path === '/checkout') page = <Checkout />;
  else if (path === '/wishlist') page = <Wishlist />;
  else if (path === '/about') page = <About />;
  else if (path === '/contact') page = <Contact />;
  else page = <NotFound />;

  return (
    <>
      <Header route={route} />
      <main key={path} className="route-in">{page}</main>
      <Footer />
      <CartDrawer />
      <Toast />
      <SalePopup />
      <Cursor />
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <StoreProvider>
      <App />
    </StoreProvider>
  </StrictMode>
);

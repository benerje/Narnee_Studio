import { Routes, Route, useLocation } from 'react-router-dom';
import { useLayoutEffect } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import CartDrawer from './components/layout/CartDrawer';
import Toasts from './components/layout/Toasts';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import CategoryPage from './pages/CategoryPage';
import WishlistPage from './pages/WishlistPage';
import NotFoundPage from './pages/NotFoundPage';
import InfoPage from './pages/InfoPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    if (hash) {
      const timeout = window.setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 0);
      return () => window.clearTimeout(timeout);
    }
    // Reset instantly on route changes so the new page never opens partway down.
    // "instant" bypasses the global `scroll-behavior: smooth` in index.css.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const location = useLocation();
  return (
    <div className="min-h-screen bg-pearl text-espresso font-body">
      <ScrollToTop />
      <Header />
      <CartDrawer />
      <Toasts />
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/category/:slug" element={<CategoryPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/contact" element={<InfoPage page="contact" />} />
        <Route path="/faqs" element={<InfoPage page="faqs" />} />
        <Route path="/shipping" element={<InfoPage page="shipping" />} />
        <Route path="/returns" element={<InfoPage page="returns" />} />
        <Route path="/our-story" element={<InfoPage page="our-story" />} />
        <Route path="/privacy-policy" element={<InfoPage page="privacy" />} />
        <Route path="/terms" element={<InfoPage page="terms" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

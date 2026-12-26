import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, ShoppingBag, Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { categories } from '../../data/categories';
import { formatPrice } from '../../utils/format';
import { products } from '../../data/products';

const navLinks = [
  { name: 'Home', to: '/' },
  { name: 'Shop All', to: '/shop' },
  { name: 'Arts', to: '/category/arts', mega: 'arts' },
  { name: 'Fabric Art', to: '/category/fabric-art-collection', mega: 'fabric' },
  { name: 'Hampers', to: '/category/hampers', mega: 'hampers' },
  { name: 'Personalized Gifts', to: '/category/personalized-accessories', mega: 'personalized' },
  { name: 'Home Decor', to: '/category/home-decor', mega: null },
  { name: 'Art Supplies', to: '/category/art-supplies', mega: null },
];

export default function Header() {
  const { cartCount, wishlist, setIsCartOpen, cartPulse, lastAddedQty } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [showPlusOne, setShowPlusOne] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const searchRef = useRef<HTMLInputElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveMega(null);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (cartPulse === 0) return;
    setShowPlusOne(true);
    const t = window.setTimeout(() => setShowPlusOne(false), 1100);
    return () => window.clearTimeout(t);
  }, [cartPulse]);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobileOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const submitSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    const q = searchValue.trim();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
    setSearchOpen(false);
  };

  const suggestions = searchValue.trim().length > 1
    ? products.filter((p) => p.name.toLowerCase().includes(searchValue.toLowerCase())).slice(0, 4)
    : [];

  const activeCategory = activeMega
    ? categories.find((c) =>
        (activeMega === 'arts' && c.slug === 'arts') ||
        (activeMega === 'fabric' && c.slug === 'fabric-art-collection') ||
        (activeMega === 'hampers' && c.slug === 'hampers') ||
        (activeMega === 'personalized' && c.slug === 'personalized-accessories')
      )
    : null;

  return (
    <header ref={headerRef} className="sticky top-0 z-50">
      {/* Announcement bar */}
      <div className="bg-powder text-espresso text-center text-[11px] sm:text-sm py-2 sm:py-2.5 px-3 sm:px-4 tracking-wide">
        <span className="inline-flex items-center gap-2">
          <span className="hidden sm:inline text-dusty">✦</span>
          Discover Something Beautiful – Handmade With Love.
          <span className="hidden sm:inline text-dusty">✦</span>
        </span>
      </div>

      <div className={`bg-pearl/95 backdrop-blur-md border-b border-taupe/30 transition-shadow duration-300 ${scrolled ? 'shadow-soft' : ''}`}>
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4">
            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 -ml-2 text-espresso hover:text-mutedrose transition-colors flex-shrink-0"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={24} />
            </button>

            {/* Logo */}
            <Link to="/" className="min-w-0 flex-shrink group" aria-label="NarneeStudio home">
              <div className="flex flex-col leading-none min-w-0">
                <span className="font-heading text-[22px] sm:text-[28px] tracking-tight text-espresso group-hover:text-mutedrose transition-colors duration-300 truncate">
                  Narnee<span className="text-dusty">Studio</span>
                </span>
                <span className="text-[8px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.28em] uppercase text-espresso/60 mt-1 font-body truncate">
                  Where Creativity Finds a Home
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Primary navigation">
              {navLinks.map((link) => {
                const hasMega = !!link.mega;
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => hasMega && setActiveMega(link.mega!)}
                    onMouseLeave={() => hasMega && setActiveMega(null)}
                  >
                    <NavLink
                      to={link.to}
                      className={({ isActive }) =>
                        `px-2 xl:px-3 py-2 text-[13px] xl:text-sm font-medium tracking-wide transition-colors inline-flex items-center gap-1 whitespace-nowrap ${
                          isActive ? 'text-mutedrose' : 'text-espresso/80 hover:text-mutedrose'
                        }`
                      }
                      onClick={() => setActiveMega(null)}
                    >
                      {link.name}
                      {hasMega && <ChevronDown size={14} className={`transition-transform duration-200 ${activeMega === link.mega ? 'rotate-180' : ''}`} />}
                    </NavLink>
                  </div>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-0.5 sm:gap-2 flex-shrink-0">
              <button
                onClick={() => setSearchOpen((v) => !v)}
                className="p-2 sm:p-2.5 text-espresso/80 hover:text-mutedrose hover:bg-blush rounded-full transition-all"
                aria-label="Search"
                aria-expanded={searchOpen}
              >
                <Search size={20} />
              </button>
              <Link
                to="/wishlist"
                className="p-2 sm:p-2.5 text-espresso/80 hover:text-mutedrose hover:bg-blush rounded-full transition-all relative"
                aria-label={`Wishlist, ${wishlist.length} items`}
              >
                <Heart size={20} />
                {wishlist.length > 0 && (
                  <span className="absolute top-0.5 right-0.5 sm:top-1 sm:right-1 min-w-[18px] h-[18px] px-1 bg-dusty text-white text-[10px] font-semibold rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>
              <button
                onClick={() => setIsCartOpen(true)}
                className="p-2 sm:p-2.5 text-espresso/80 hover:text-mutedrose hover:bg-blush rounded-full transition-all relative"
                aria-label={`Shopping bag, ${cartCount} items`}
              >
                <motion.span
                  key={cartPulse}
                  animate={cartPulse > 0 ? { scale: [1, 1.18, 1], rotate: [0, -6, 0] } : undefined}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="inline-flex"
                >
                  <ShoppingBag size={20} />
                </motion.span>
                <AnimatePresence>
                  {showPlusOne && (
                    <motion.span
                      key={cartPulse}
                      initial={{ opacity: 0, y: 6, scale: 0.7 }}
                      animate={{ opacity: 1, y: -18, scale: 1 }}
                      exit={{ opacity: 0, y: -26, scale: 0.8 }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                      className="pointer-events-none absolute -left-2 top-1 px-2 py-[3px] rounded-full bg-espresso text-pearl text-[10px] font-semibold shadow-soft"
                    >
                      +{lastAddedQty}
                    </motion.span>
                  )}
                </AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key={`badge-${cartPulse}`}
                    animate={cartPulse > 0 ? { scale: [1, 1.3, 1] } : undefined}
                    transition={{ duration: 0.32, ease: 'easeOut' }}
                    className="absolute top-0.5 right-0.5 sm:top-1 sm:right-1 min-w-[18px] h-[18px] px-1 bg-dusty text-white text-[10px] font-semibold rounded-full flex items-center justify-center"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mega menu */}
        <AnimatePresence>
          {activeCategory && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 right-0 bg-pearl border-b border-taupe/30 shadow-lifted hidden lg:block"
              onMouseEnter={() => setActiveMega(activeMega)}
              onMouseLeave={() => setActiveMega(null)}
            >
              <div className="mx-auto max-w-7xl px-8 py-8 grid grid-cols-12 gap-8">
                <div className="col-span-4">
                  <p className="text-xs tracking-[0.25em] uppercase text-dusty font-semibold mb-3">Collection</p>
                  <h3 className="font-heading text-3xl text-espresso mb-2">{activeCategory.name}</h3>
                  <p className="text-sm text-espresso/70 mb-5 leading-relaxed max-w-sm">{activeCategory.description}</p>
                  <Link
                    to={`/category/${activeCategory.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-mutedrose hover:text-espresso transition-colors group"
                    onClick={() => setActiveMega(null)}
                  >
                    Explore Collection
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
                <div className="col-span-4">
                  <p className="text-xs tracking-[0.25em] uppercase text-dusty font-semibold mb-4">Browse</p>
                  <ul className="space-y-3">
                    {activeCategory.subcategories.map((sub) => (
                      <li key={sub.id}>
                        <Link
                          to={`/category/${activeCategory.slug}?sub=${sub.slug}`}
                          className="text-sm text-espresso/80 hover:text-mutedrose hover:pl-1 transition-all inline-block"
                          onClick={() => setActiveMega(null)}
                        >
                          {sub.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="col-span-4">
                  <Link
                    to={`/category/${activeCategory.slug}`}
                    className="block rounded-2xl overflow-hidden group relative aspect-[4/3]"
                    onClick={() => setActiveMega(null)}
                  >
                    <img
                      src={activeCategory.image}
                      alt={activeCategory.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 to-transparent" />
                    <span className="absolute bottom-4 left-4 text-pearl font-heading text-xl">Shop {activeCategory.name}</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Search bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-taupe/20 bg-blush/40"
            >
              <div className="mx-auto max-w-3xl px-4 sm:px-6 py-5">
                <form onSubmit={submitSearch} className="relative">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-espresso/40" />
                  <input
                    ref={searchRef}
                    type="text"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    placeholder="Search for gifts, art, hampers..."
                    className="w-full bg-pearl border border-taupe/50 rounded-full py-3.5 pl-11 pr-28 text-sm text-espresso placeholder:text-espresso/40 focus:outline-none focus:border-dusty focus:ring-1 focus:ring-dusty/30"
                    aria-label="Search products"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2 bg-dusty text-white text-sm font-medium rounded-full hover:bg-mutedrose transition-colors"
                  >
                    Search
                  </button>
                </form>
                {suggestions.length > 0 && (
                  <div className="mt-3 bg-pearl rounded-2xl border border-taupe/30 overflow-hidden">
                    {suggestions.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          navigate(`/shop?q=${encodeURIComponent(p.name)}`);
                          setSearchOpen(false);
                          setSearchValue('');
                        }}
                        className="w-full flex items-center gap-4 px-4 py-3 hover:bg-blush/60 transition-colors text-left"
                      >
                        <img src={p.image} alt="" className="w-12 h-12 rounded-lg object-cover bg-blush" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-espresso truncate">{p.name}</p>
                          <p className="text-xs text-espresso/60">{p.category}</p>
                        </div>
                        <span className="text-sm text-mutedrose font-medium">{formatPrice(p.price)}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-espresso/30 z-[60] lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="fixed top-0 left-0 bottom-0 w-[min(340px,85vw)] bg-pearl z-[70] lg:hidden flex flex-col shadow-lifted"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
            >
              <div className="flex items-center justify-between px-5 py-5 border-b border-taupe/30">
                <div>
                  <span className="font-heading text-2xl text-espresso">Narnee<span className="text-dusty">Studio</span></span>
                  <p className="text-[9px] tracking-[0.25em] uppercase text-espresso/55 mt-1">Where Creativity Finds a Home</p>
                </div>
                <button onClick={() => setMobileOpen(false)} className="p-2 text-espresso hover:bg-blush rounded-full" aria-label="Close menu">
                  <X size={22} />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto px-5 py-6" aria-label="Mobile navigation">
                <ul className="space-y-1">
                  {navLinks.map((link) => (
                    <li key={link.name}>
                      <NavLink
                        to={link.to}
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) =>
                          `block py-3 px-2 text-base font-heading border-b border-taupe/20 transition-colors ${
                            isActive ? 'text-mutedrose' : 'text-espresso hover:text-mutedrose'
                          }`
                        }
                      >
                        {link.name}
                      </NavLink>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 space-y-3">
                  <Link to="/wishlist" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 px-2 py-2 text-sm text-espresso/80 hover:text-mutedrose">
                    <Heart size={18} /> Wishlist ({wishlist.length})
                  </Link>
                  <button onClick={() => { setMobileOpen(false); setIsCartOpen(true); }} className="flex items-center gap-3 px-2 py-2 text-sm text-espresso/80 hover:text-mutedrose w-full text-left">
                    <ShoppingBag size={18} /> Shopping Bag ({cartCount})
                  </button>
                </div>
              </nav>
              <div className="px-5 py-5 border-t border-taupe/30 bg-blush/40">
                <p className="text-xs text-espresso/70 leading-relaxed italic font-heading">
                  "Handcrafted with Love. Designed to Be Remembered."
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

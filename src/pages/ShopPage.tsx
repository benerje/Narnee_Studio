import { useMemo, useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import { products } from '../data/products';
import { categories } from '../data/categories';
import ProductCard from '../components/products/ProductCard';
import QuickViewModal from '../components/products/QuickViewModal';
import type { Product } from '../types';

const occasionMap: Record<string, string[]> = {
  birthday: ['Birthday Hampers', 'Fridge Magnets', 'Key Chains', 'Invitation Cards', 'Resin Art'],
  wedding: ['Marriage Hampers', 'Invitation Cards', 'Resin Work', 'Photo Thread Work', 'Handbags'],
  newborn: ['Newborn Baby Hampers', 'MDF Board Art', 'Fridge Magnets', 'Canvas Art'],
  proposal: ['Proposal Hampers', 'Resin Work', 'Flowers with Pipe Cleaner', 'Photo Thread Work'],
  housewarming: ['Home Decor', 'Canvas Art', 'Stone Art', 'MDF Board Art'],
  'special-moments': ['Resin Art', 'Photo Thread Work', 'Shine Art Photo', 'Embroidery Design', 'Handbags'],
};

const occasionLabels: Record<string, string> = {
  birthday: 'Birthday',
  wedding: 'Wedding & Anniversary',
  newborn: 'Newborn Baby',
  proposal: 'Proposal',
  housewarming: 'Housewarming',
  'special-moments': 'Special Moments',
};

export default function ShopPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const occasion = params.get('occasion') || '';
  const sort = params.get('sort') || '';
  const cat = params.get('category') || '';
  const discountsOnly = params.get('discounts') === 'true';
  const [query, setQuery] = useState(q);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => { setQuery(q); }, [q]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (q.trim()) {
      const term = q.toLowerCase();
      list = list.filter((p) =>
        [p.name, p.category, p.description].join(' ').toLowerCase().includes(term)
      );
    }
    if (discountsOnly) {
      list = list.filter((p) => p.originalPrice && p.originalPrice > p.price);
    }
    if (occasion && occasionMap[occasion]) {
      const allowed = occasionMap[occasion];
      list = list.filter((p) => allowed.includes(p.category) || (occasion === 'housewarming' && p.categorySlug === 'home-decor'));
    }
    if (cat) {
      const main = categories.find((c) => c.slug === cat);
      if (main) {
        const subSlugs = main.subcategories.map((s) => s.slug);
        const subNames = main.subcategories.map((s) => s.name);
        list = list.filter((p) => subSlugs.includes(p.categorySlug) || subNames.includes(p.category) || p.categorySlug === cat);
      } else {
        // maybe a subcategory slug
        list = list.filter((p) => p.categorySlug === cat);
      }
    }
    if (sort === 'new') {
      list.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
    } else if (sort === 'price-low') {
      list.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-high') {
      list.sort((a, b) => b.price - a.price);
    }
    return list;
  }, [q, occasion, cat, sort, discountsOnly]);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next);
  };

  const clearAll = () => setParams({});

  const activeFiltersCount = [q, occasion, cat, sort, discountsOnly ? '1' : ''].filter(Boolean).length;

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-pearl min-h-screen"
    >
      <div className="bg-blush border-b border-taupe/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <p className="text-xs tracking-[0.25em] uppercase text-mutedrose font-semibold mb-3">NarneeStudio</p>
          <h1 className="font-heading text-4xl sm:text-5xl text-espresso">
            {discountsOnly ? 'Special Discounts' : occasion ? `Gifts for ${occasionLabels[occasion] || 'Every Occasion'}` : q ? `Search results` : 'Shop All Creations'}
          </h1>
          <p className="mt-4 text-espresso/70 max-w-2xl leading-relaxed">
            {discountsOnly
              ? 'Beautiful handmade creations with special offer pricing — for a limited time.'
              : q
              ? `Showing results for "${q}".`
              : 'Explore our full collection of handmade art, personalized gifts, and beautiful keepsakes.'}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-4 justify-between mb-8">
          <div className="flex-1 max-w-md">
            <form
              onSubmit={(e) => { e.preventDefault(); updateParam('q', query.trim()); }}
              className="relative"
            >
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-espresso/40" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-white border border-taupe/50 rounded-full py-3 pl-11 pr-4 text-sm text-espresso placeholder:text-espresso/40 focus:outline-none focus:border-dusty"
              />
            </form>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={() => setShowFilters((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-taupe/50 rounded-full text-sm text-espresso hover:bg-blush transition-colors lg:hidden"
            >
              <SlidersHorizontal size={16} /> Filters
              {activeFiltersCount > 0 && <span className="w-5 h-5 rounded-full bg-dusty text-white text-[10px] flex items-center justify-center">{activeFiltersCount}</span>}
            </button>
            <select
              value={sort}
              onChange={(e) => updateParam('sort', e.target.value)}
              className="px-4 py-2.5 border border-taupe/50 rounded-full text-sm text-espresso bg-white focus:outline-none focus:border-dusty"
              aria-label="Sort products"
            >
              <option value="">Sort: Featured</option>
              <option value="new">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
            {activeFiltersCount > 0 && (
              <button onClick={clearAll} className="text-sm text-mutedrose hover:text-espresso inline-flex items-center gap-1">
                <X size={14} /> Clear all
              </button>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Filters */}
          <aside className={`${showFilters ? 'block' : 'hidden'} lg:block lg:col-span-3`}>
            <div className="bg-white/70 border border-taupe/30 rounded-2xl p-6 sticky top-28">
              <h2 className="font-heading text-xl text-espresso mb-5">Filter</h2>

              <div className="mb-6">
                <p className="text-xs tracking-[0.18em] uppercase text-espresso/60 font-semibold mb-3">Offers</p>
                <button
                  onClick={() => updateParam('discounts', discountsOnly ? '' : 'true')}
                  className={`block text-sm text-left w-full py-1 transition-colors ${discountsOnly ? 'text-mutedrose font-medium' : 'text-espresso/75 hover:text-mutedrose'}`}
                >
                  {discountsOnly ? '✓ Showing Discounts Only' : 'Show Discounts Only'}
                </button>
              </div>

              <div className="mb-6">
                <p className="text-xs tracking-[0.18em] uppercase text-espresso/60 font-semibold mb-3">Category</p>
                <div className="space-y-2">
                  <button
                    onClick={() => updateParam('category', '')}
                    className={`block text-sm text-left w-full py-1 transition-colors ${!cat ? 'text-mutedrose font-medium' : 'text-espresso/75 hover:text-mutedrose'}`}
                  >
                    All Categories
                  </button>
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => updateParam('category', c.slug)}
                      className={`block text-sm text-left w-full py-1 transition-colors ${cat === c.slug ? 'text-mutedrose font-medium' : 'text-espresso/75 hover:text-mutedrose'}`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-espresso/60 font-semibold mb-3">Occasion</p>
                <div className="space-y-2">
                  <button
                    onClick={() => updateParam('occasion', '')}
                    className={`block text-sm text-left w-full py-1 transition-colors ${!occasion ? 'text-mutedrose font-medium' : 'text-espresso/75 hover:text-mutedrose'}`}
                  >
                    All Occasions
                  </button>
                  {Object.entries(occasionLabels).map(([value, label]) => (
                    <button
                      key={value}
                      onClick={() => updateParam('occasion', value)}
                      className={`block text-sm text-left w-full py-1 transition-colors ${occasion === value ? 'text-mutedrose font-medium' : 'text-espresso/75 hover:text-mutedrose'}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Products */}
          <div className="lg:col-span-9">
            <p className="text-sm text-espresso/60 mb-5">{filtered.length} {filtered.length === 1 ? 'creation' : 'creations'}</p>
            {filtered.length === 0 ? (
              <div className="bg-white/60 border border-taupe/30 rounded-3xl p-12 text-center">
                <p className="font-heading text-2xl text-espresso mb-2">No creations found</p>
                <p className="text-espresso/65 mb-6">Try a different search or clear your filters.</p>
                <button onClick={clearAll} className="px-6 py-3 bg-dusty text-white rounded-full hover:bg-mutedrose transition-colors">
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-6">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} onQuickView={setQuickView} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </motion.main>
  );
}

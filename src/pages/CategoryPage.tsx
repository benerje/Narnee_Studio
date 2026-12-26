import { useMemo, useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { categories } from '../data/categories';
import { products } from '../data/products';
import ProductCard from '../components/products/ProductCard';
import QuickViewModal from '../components/products/QuickViewModal';
import type { Product } from '../types';

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const [params, setParams] = useSearchParams();
  const sub = params.get('sub') || '';
  const [quickView, setQuickView] = useState<Product | null>(null);

  // Resolve main category or subcategory
  const mainCategory = categories.find((c) => c.slug === slug);
  const parentOfSub = !mainCategory ? categories.find((c) => c.subcategories.some((s) => s.slug === slug)) : null;
  const subCategory = parentOfSub?.subcategories.find((s) => s.slug === slug);

  const activeCategory = mainCategory || parentOfSub;
  const activeSubSlug = mainCategory ? sub : (slug || '');

  const displayName = subCategory ? subCategory.name : mainCategory?.name || 'Collection';
  const displayDescription = mainCategory?.description || (subCategory ? `Explore our handmade ${subCategory.name.toLowerCase()} collection, crafted with care.` : 'Explore our handcrafted collection.');
  const heroImage = mainCategory?.image || parentOfSub?.image || 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1600&auto=format&fit=crop';

  const filtered = useMemo(() => {
    if (mainCategory) {
      const subSlugs = mainCategory.subcategories.map((s) => s.slug);
      const subNames = mainCategory.subcategories.map((s) => s.name);
      let list = products.filter((p) => subSlugs.includes(p.categorySlug) || subNames.includes(p.category) || p.categorySlug === mainCategory.slug);
      if (sub) {
        const subObj = mainCategory.subcategories.find((s) => s.slug === sub);
        list = products.filter((p) => p.categorySlug === sub || (subObj && p.category === subObj.name));
      }
      return list;
    }
    if (subCategory) {
      return products.filter((p) => p.categorySlug === subCategory.slug || p.category === subCategory.name);
    }
    // fallback: try matching by slug
    return products.filter((p) => p.categorySlug === slug);
  }, [mainCategory, subCategory, sub, slug]);

  const setSub = (value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set('sub', value);
    else next.delete('sub');
    setParams(next);
  };

  if (!activeCategory && !subCategory) {
    return (
      <main className="min-h-[60vh] flex items-center justify-center bg-pearl px-4">
        <div className="text-center">
          <p className="font-heading text-3xl text-espresso mb-3">Collection not found</p>
          <p className="text-espresso/65 mb-6">The collection you're looking for doesn't exist.</p>
          <Link to="/shop" className="inline-flex items-center gap-2 px-6 py-3 bg-dusty text-white rounded-full hover:bg-mutedrose transition-colors">
            Shop All <ArrowRight size={16} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-pearl min-h-screen"
    >
      {/* Hero */}
      <div className="relative h-[340px] sm:h-[420px] overflow-hidden bg-powder">
        <img src={heroImage} alt={displayName} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/70 via-espresso/45 to-espresso/20" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full flex items-end pb-10 sm:pb-14">
          <div className="max-w-2xl">
            <p className="text-pearl/75 text-xs tracking-[0.25em] uppercase mb-3">
              <Link to="/" className="hover:text-pearl transition-colors">Home</Link>
              <span className="mx-2">/</span>
              {parentOfSub ? (
                <>
                  <Link to={`/category/${parentOfSub.slug}`} className="hover:text-pearl transition-colors">{parentOfSub.name}</Link>
                  <span className="mx-2">/</span>
                </>
              ) : null}
              <span className="text-pearl">{displayName}</span>
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-pearl leading-tight">{displayName}</h1>
            <p className="mt-4 text-pearl/85 text-base sm:text-lg leading-relaxed max-w-xl">{displayDescription}</p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Subcategory pills */}
        {mainCategory && mainCategory.subcategories.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 className="font-heading text-xl text-espresso">Browse {mainCategory.name}</h2>
              <Link to="/shop" className="text-sm text-mutedrose hover:text-espresso inline-flex items-center gap-1">
                View All <ArrowRight size={14} />
              </Link>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={() => setSub('')}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  !activeSubSlug ? 'bg-dusty text-white shadow-sm' : 'bg-white border border-taupe/50 text-espresso/80 hover:border-dusty hover:text-mutedrose'
                }`}
              >
                All {mainCategory.name}
              </button>
              {mainCategory.subcategories.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSub(s.slug)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                    activeSubSlug === s.slug ? 'bg-dusty text-white shadow-sm' : 'bg-white border border-taupe/50 text-espresso/80 hover:border-dusty hover:text-mutedrose'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* When landing on a subcategory directly, show sibling subcategories */}
        {subCategory && parentOfSub && (
          <div className="mb-10">
            <p className="text-sm text-espresso/60 mb-4">More in {parentOfSub.name}</p>
            <div className="flex flex-wrap gap-2.5">
              {parentOfSub.subcategories.map((s) => (
                <Link
                  key={s.id}
                  to={`/category/${s.slug}`}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                    s.slug === slug ? 'bg-dusty text-white shadow-sm' : 'bg-white border border-taupe/50 text-espresso/80 hover:border-dusty hover:text-mutedrose'
                  }`}
                >
                  {s.name}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-4 mb-6">
          <p className="text-sm text-espresso/60">{filtered.length} {filtered.length === 1 ? 'creation' : 'creations'}</p>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white/60 border border-taupe/30 rounded-3xl p-12 sm:p-16 text-center">
            <p className="font-heading text-2xl sm:text-3xl text-espresso mb-3">New creations coming soon</p>
            <p className="text-espresso/65 max-w-md mx-auto mb-6 leading-relaxed">
              We're lovingly crafting pieces for this collection. In the meantime, explore our other handmade treasures.
            </p>
            <Link to="/shop" className="inline-flex items-center gap-2 px-7 py-3.5 bg-dusty text-white rounded-full hover:bg-mutedrose transition-colors font-medium">
              Explore All Creations <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={setQuickView} />
            ))}
          </div>
        )}
      </div>
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </motion.main>
  );
}

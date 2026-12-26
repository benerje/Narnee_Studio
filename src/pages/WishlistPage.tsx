import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { products } from '../data/products';
import ProductCard from '../components/products/ProductCard';
import QuickViewModal from '../components/products/QuickViewModal';
import type { Product } from '../types';

export default function WishlistPage() {
  const { wishlist } = useStore();
  const [quickView, setQuickView] = useState<Product | null>(null);
  const items = useMemo(() => products.filter((p) => wishlist.includes(p.id)), [wishlist]);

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
          <p className="text-xs tracking-[0.25em] uppercase text-mutedrose font-semibold mb-3">Your Favorites</p>
          <h1 className="font-heading text-4xl sm:text-5xl text-espresso">Your Wishlist</h1>
          <p className="mt-4 text-espresso/70 max-w-2xl leading-relaxed">
            The pieces you love, saved in one beautiful place.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {items.length === 0 ? (
          <div className="bg-white/60 border border-taupe/30 rounded-3xl p-12 sm:p-16 text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-powder flex items-center justify-center text-dusty mx-auto mb-5">
              <Heart size={28} />
            </div>
            <p className="font-heading text-2xl sm:text-3xl text-espresso mb-3">Your wishlist is empty</p>
            <p className="text-espresso/65 mb-6 leading-relaxed">
              Save the creations you love and come back to them anytime.
            </p>
            <Link to="/shop" className="inline-flex items-center gap-2 px-7 py-3.5 bg-dusty text-white rounded-full hover:bg-mutedrose transition-colors font-medium">
              Discover Creations <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <>
            <p className="text-sm text-espresso/60 mb-6">{items.length} saved {items.length === 1 ? 'item' : 'items'}</p>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
              {items.map((product) => (
                <ProductCard key={product.id} product={product} onQuickView={setQuickView} />
              ))}
            </div>
          </>
        )}
      </div>
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </motion.main>
  );
}

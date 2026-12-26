import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getBestsellers } from '../../data/products';
import type { Product } from '../../types';
import ProductCarousel from '../products/ProductCarousel';
import QuickViewModal from '../products/QuickViewModal';

export default function BestSellers() {
  const [quickView, setQuickView] = useState<Product | null>(null);
  const products = getBestsellers();

  return (
    <section className="py-20 sm:py-24 bg-pearl overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 pr-0 md:pr-28">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.28em] uppercase text-mutedrose font-semibold mb-4">
              <span className="w-8 h-px bg-dusty" />
              Best Sellers
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-espresso leading-tight">
              Our Most Loved Creations.
            </h2>
            <p className="mt-4 text-espresso/70 text-base sm:text-lg leading-relaxed max-w-xl">
              The pieces our community keeps coming back to — handcrafted, personal, and made to be cherished.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-mutedrose hover:text-espresso transition-colors group self-start md:self-auto"
          >
            View All
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <ProductCarousel products={products} onQuickView={setQuickView} />
      </div>
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </section>
  );
}

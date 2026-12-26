import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getFeatured } from '../../data/products';
import type { Product } from '../../types';
import ProductCard from '../products/ProductCard';
import QuickViewModal from '../products/QuickViewModal';

export default function FeaturedProducts() {
  const [quickView, setQuickView] = useState<Product | null>(null);
  const products = getFeatured();

  return (
    <section className="py-20 sm:py-24 bg-blush/50" id="featured">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.28em] uppercase text-mutedrose font-semibold mb-4">
              <span className="w-8 h-px bg-dusty" />
              Handpicked for You
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-espresso leading-tight">
              Beautiful Things, Made Just for You.
            </h2>
            <p className="mt-4 text-espresso/70 text-base sm:text-lg leading-relaxed max-w-xl">
              From personalized keepsakes to handmade art, discover creations crafted to make every gift feel personal.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-mutedrose hover:text-espresso transition-colors group self-start md:self-auto"
          >
            Shop All Products
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={setQuickView} />
          ))}
        </div>
      </div>
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </section>
  );
}

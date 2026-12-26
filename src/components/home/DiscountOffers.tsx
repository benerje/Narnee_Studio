import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Tag } from 'lucide-react';
import { products } from '../../data/products';
import { formatPrice } from '../../utils/format';
import type { Product } from '../../types';
import QuickViewModal from '../products/QuickViewModal';

export default function DiscountOffers() {
  const [quickView, setQuickView] = useState<Product | null>(null);
  const offers = products.filter((p) => p.originalPrice).slice(0, 4);

  return (
    <section className="bg-pearl py-10 sm:py-12 border-b border-taupe/20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ scale: [1, 1.08, 1], rotate: [0, -6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-10 h-10 rounded-full bg-powder flex items-center justify-center text-dusty"
            >
              <Tag size={18} />
            </motion.div>
            <div>
              <p className="text-[11px] tracking-[0.22em] uppercase text-mutedrose font-semibold">Special Offers</p>
              <h2 className="font-heading text-2xl sm:text-3xl text-espresso leading-tight">A little extra love, for less.</h2>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-sm text-espresso/60">
            <Sparkles size={15} className="text-dusty" />
            <span>Limited-time handmade picks</span>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {offers.map((product, index) => {
            const discount = product.originalPrice
              ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
              : 0;
            return (
              <motion.button
                key={product.id}
                type="button"
                onClick={() => setQuickView(product)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="group text-left bg-white/80 border border-taupe/25 rounded-2xl p-2.5 sm:p-4 hover:shadow-lifted hover:border-rosebeige/60 transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-4 sm:items-center">
                  <div className="relative w-full aspect-[4/4.8] sm:w-24 sm:h-28 sm:aspect-auto rounded-xl overflow-hidden bg-blush flex-shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                      loading="lazy"
                    />
                    <motion.span
                      animate={{ y: [0, -2, 0] }}
                      transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', delay: index * 0.15 }}
                      className="absolute top-2 left-2 bg-dusty text-white text-[9px] sm:text-[10px] font-bold px-2 py-1 rounded-full shadow-sm"
                    >
                      {discount}% OFF
                    </motion.span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.14em] uppercase text-mutedrose/80 font-medium mb-1 truncate">
                      {product.category}
                    </p>
                    <h3 className="font-heading text-[13px] sm:text-base text-espresso leading-snug line-clamp-2 mb-1.5 sm:mb-2 min-h-[2.1rem] sm:min-h-0">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                      <span className="text-[13px] sm:text-base font-semibold text-espresso">{formatPrice(product.price)}</span>
                      {product.originalPrice && (
                        <span className="text-[11px] sm:text-sm text-espresso/40 line-through">{formatPrice(product.originalPrice)}</span>
                      )}
                    </div>
                    <span className="mt-2 hidden sm:inline-flex items-center gap-1 text-xs text-mutedrose font-medium group-hover:gap-2 transition-all">
                      Shop offer <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </section>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Tag, ArrowRight, Percent } from 'lucide-react';
import { products } from '../../data/products';
import { formatPrice } from '../../utils/format';
import type { Product } from '../../types';
import QuickViewModal from '../products/QuickViewModal';

export default function DiscountOffers() {
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [paused, setPaused] = useState(false);
  const offers = products.filter((p) => p.originalPrice);
  // duplicate for seamless infinite marquee
  const loop = [...offers, ...offers];

  return (
    <section className="bg-blush/60 py-8 sm:py-10 border-y border-taupe/20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="w-10 h-10 rounded-full bg-powder border border-rosebeige/50 flex items-center justify-center text-dusty"
            >
              <Percent size={18} />
            </motion.div>
            <div>
              <p className="text-[11px] tracking-[0.22em] uppercase text-mutedrose font-semibold">Limited-Time Offers</p>
              <h2 className="font-heading text-xl sm:text-2xl text-espresso leading-tight">Handmade favorites, now with a little extra love.</h2>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 text-xs text-espresso/55">
            <Tag size={14} className="text-dusty" />
            <span>Tap an offer to view the product</span>
          </div>
        </div>
      </div>

      {/* Infinite moving marquee */}
      <div
        className="relative"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-20 bg-gradient-to-r from-blush to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 sm:w-20 bg-gradient-to-l from-blush to-transparent z-10" />

        <div className="overflow-hidden">
          <div
            className="flex gap-4 sm:gap-5 w-max pr-4 sm:pr-5"
            style={{
              animation: 'marquee 38s linear infinite',
              animationPlayState: paused ? 'paused' : 'running',
            }}
          >
            {loop.map((product, index) => {
              const discount = product.originalPrice
                ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                : 0;
              return (
                <button
                  key={`${product.id}-${index}`}
                  type="button"
                  onClick={() => setQuickView(product)}
                  className="group flex-shrink-0 w-[280px] sm:w-[340px] text-left bg-white/85 backdrop-blur border border-taupe/25 rounded-2xl p-3 sm:p-4 hover:shadow-lifted hover:border-rosebeige/70 transition-all duration-300"
                >
                  <div className="flex gap-3 sm:gap-4 items-center">
                    <div className="relative w-24 h-28 sm:w-28 sm:h-32 rounded-xl overflow-hidden bg-blush flex-shrink-0">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500"
                        loading="lazy"
                      />
                      <motion.span
                        animate={{ scale: [1, 1.06, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute top-2 left-2 bg-dusty text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm"
                      >
                        {discount}% OFF
                      </motion.span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] tracking-[0.14em] uppercase text-mutedrose/80 font-medium mb-1 truncate">
                        {product.category}
                      </p>
                      <h3 className="font-heading text-base sm:text-lg text-espresso leading-snug line-clamp-2 mb-2">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-base font-semibold text-espresso">{formatPrice(product.price)}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-espresso/40 line-through">{formatPrice(product.originalPrice)}</span>
                        )}
                      </div>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs text-mutedrose font-medium group-hover:gap-2 transition-all">
                        Grab this offer <ArrowRight size={13} />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </section>
  );
}

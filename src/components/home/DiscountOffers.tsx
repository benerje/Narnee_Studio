import { useState } from 'react';
import { motion } from 'framer-motion';
import { Tag, ArrowRight, Percent } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categories } from '../../data/categories';

export default function DiscountOffers() {
  const [paused, setPaused] = useState(false);
  // duplicate for seamless infinite marquee
  const loop = [...categories, ...categories];

  return (
    <section className="bg-blush/60 py-8 sm:py-10 border-y border-taupe/20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-5">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="w-10 h-10 rounded-full bg-powder border border-rosebeige/50 flex items-center justify-center text-dusty"
            >
              <Percent size={18} />
            </motion.div>
            <div>
              <p className="text-[11px] tracking-[0.22em] uppercase text-mutedrose font-semibold">Special Offers</p>
              <h2 className="font-heading text-xl sm:text-2xl text-espresso leading-tight">Explore categories & discover lovely deals.</h2>
            </div>
          </div>
          <Link
            to="/shop?discounts=true"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-dusty text-white rounded-full text-sm font-medium hover:bg-mutedrose transition-colors shadow-sm group"
          >
            View All Discounts
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="mt-3 flex items-center gap-2 text-xs text-espresso/55">
          <Tag size={14} className="text-dusty" />
          <span>Browse by category or view all discounted creations</span>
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
            className="flex gap-4 sm:gap-5 w-max pr-4 sm:pr-5 animate-marquee"
            style={{
              animationDuration: '70s',
              animationPlayState: paused ? 'paused' : 'running',
            }}
          >
            {loop.map((cat, index) => (
              <Link
                key={`${cat.id}-${index}`}
                to={`/category/${cat.slug}`}
                className="group flex-shrink-0 w-[240px] sm:w-[300px] text-left bg-white/85 backdrop-blur border border-taupe/25 rounded-2xl p-3 sm:p-4 hover:shadow-lifted hover:border-rosebeige/70 transition-all duration-300"
              >
                <div className="flex gap-3 sm:gap-4 items-center">
                  <div className="relative w-20 h-24 sm:w-24 sm:h-28 rounded-xl overflow-hidden bg-blush flex-shrink-0">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500"
                      loading="lazy"
                    />
                    <span className="absolute top-2 left-2 bg-dusty text-white text-[9px] sm:text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                      Explore
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] tracking-[0.14em] uppercase text-mutedrose/80 font-medium mb-1">
                      {cat.subcategories.length} collections
                    </p>
                    <h3 className="font-heading text-lg text-espresso leading-snug mb-2">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-espresso/65 line-clamp-2 mb-2">{cat.description}</p>
                    <span className="inline-flex items-center gap-1 text-xs text-mutedrose font-medium group-hover:gap-2 transition-all">
                      Shop category <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

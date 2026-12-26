import { useState } from 'react';
import { Heart, Eye, ShoppingBag, Minus, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Product } from '../../types';
import { useStore } from '../../hooks/useStore';
import { formatPrice } from '../../utils/format';

interface Props {
  product: Product;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({ product, onQuickView }: Props) {
  const { addToCart, decrementFromCart, getCartQuantity, toggleWishlist, isWishlisted } = useStore();
  const wished = isWishlisted(product.id);
  const qty = getCartQuantity(product.id);
  const [imgLoaded, setImgLoaded] = useState(false);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="group bg-white rounded-2xl border border-taupe/25 overflow-hidden hover:shadow-lifted hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-blush">
        {!imgLoaded && <div className="absolute inset-0 bg-powder animate-pulse" />}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
        />

        {/* Badges */}
        <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex flex-col gap-1.5 sm:gap-2">
          {product.isNew && (
            <span className="px-2 sm:px-3 py-1 bg-pearl/95 text-espresso text-[9px] sm:text-[10px] font-semibold tracking-[0.12em] uppercase rounded-full shadow-sm">
              New
            </span>
          )}
          {discount > 0 && (
            <span className="px-2 sm:px-3 py-1 bg-dusty text-white text-[9px] sm:text-[10px] font-semibold tracking-[0.1em] uppercase rounded-full shadow-sm">
              {discount}% Off
            </span>
          )}
          {product.personalized && !product.isNew && discount === 0 && (
            <span className="px-2 sm:px-3 py-1 bg-pearl/95 text-mutedrose text-[9px] sm:text-[10px] font-semibold tracking-[0.1em] uppercase rounded-full shadow-sm">
              Custom
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={wished}
          className={`absolute top-2 right-2 sm:top-3 sm:right-3 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm ${
            wished
              ? 'bg-dusty text-white scale-100'
              : 'bg-pearl/90 text-espresso/70 hover:bg-dusty hover:text-white'
          }`}
        >
          <Heart size={16} className={wished ? 'fill-current sm:w-[18px] sm:h-[18px]' : 'sm:w-[18px] sm:h-[18px]'} />
        </button>

        {/* Hover actions (desktop) */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hidden xl:block">
          <div className="flex gap-2">
            <button
              onClick={() => onQuickView(product)}
              className="flex-1 bg-pearl/95 backdrop-blur text-espresso py-3 rounded-full text-xs font-semibold tracking-wide hover:bg-white transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <Eye size={15} /> Quick View
            </button>
            {qty > 0 ? (
              <motion.div
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="flex-1 bg-dusty text-white rounded-full flex items-center justify-between px-1.5 py-1 shadow-sm"
              >
                <button
                  onClick={() => decrementFromCart(product.id)}
                  aria-label={`Decrease quantity of ${product.name}`}
                  className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 transition-colors flex items-center justify-center"
                >
                  <Minus size={14} />
                </button>
                <span className="text-sm font-semibold tabular-nums px-2" aria-live="polite">{qty}</span>
                <button
                  onClick={() => addToCart(product.id)}
                  aria-label={`Increase quantity of ${product.name}`}
                  className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 transition-colors flex items-center justify-center"
                >
                  <Plus size={14} />
                </button>
              </motion.div>
            ) : (
              <button
                onClick={() => addToCart(product.id)}
                className="flex-1 bg-dusty text-white py-3 rounded-full text-xs font-semibold tracking-wide hover:bg-mutedrose transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <ShoppingBag size={15} /> Add to Bag
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="p-3 sm:p-5">
        <p className="text-[10px] sm:text-[11px] tracking-[0.14em] sm:tracking-[0.18em] uppercase text-mutedrose/80 font-medium mb-1 sm:mb-1.5 truncate">{product.category}</p>
        <h3 className="font-heading text-[15px] sm:text-lg text-espresso leading-snug mb-1.5 sm:mb-2 min-h-[2.6rem] sm:min-h-[3.2rem] line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          <span className="text-sm sm:text-base font-semibold text-espresso">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-xs sm:text-sm text-espresso/40 line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>

        {/* Mobile/tablet actions */}
        <div className="mt-3 sm:mt-4 flex gap-1.5 sm:gap-2 xl:hidden">
          <button
            onClick={() => onQuickView(product)}
            className="flex-1 border border-taupe/60 text-espresso py-2 sm:py-2.5 rounded-full text-[11px] font-medium hover:bg-blush transition-colors"
            aria-label={`Quick view ${product.name}`}
          >
            View
          </button>
          {qty > 0 ? (
            <div className="flex-1 bg-dusty text-white rounded-full flex items-center justify-between px-1 py-0.5 sm:py-1">
              <button
                onClick={() => decrementFromCart(product.id)}
                aria-label={`Decrease quantity of ${product.name}`}
                className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/20 hover:bg-white/30 transition-colors flex items-center justify-center"
              >
                <Minus size={13} />
              </button>
              <span className="text-[11px] sm:text-xs font-semibold tabular-nums" aria-live="polite">{qty}</span>
              <button
                onClick={() => addToCart(product.id)}
                aria-label={`Increase quantity of ${product.name}`}
                className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/20 hover:bg-white/30 transition-colors flex items-center justify-center"
              >
                <Plus size={13} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => addToCart(product.id)}
              className="flex-1 bg-dusty text-white py-2 sm:py-2.5 rounded-full text-[11px] font-medium hover:bg-mutedrose transition-colors inline-flex items-center justify-center gap-1"
              aria-label={`Add ${product.name} to bag`}
            >
              <ShoppingBag size={13} />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

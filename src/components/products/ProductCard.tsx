import { useState } from 'react';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Product } from '../../types';
import { useStore } from '../../hooks/useStore';
import { formatPrice } from '../../utils/format';

interface Props {
  product: Product;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({ product, onQuickView }: Props) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const wished = isWishlisted(product.id);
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
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <span className="px-3 py-1 bg-pearl/95 text-espresso text-[10px] font-semibold tracking-[0.15em] uppercase rounded-full shadow-sm">
              New
            </span>
          )}
          {discount > 0 && (
            <span className="px-3 py-1 bg-dusty text-white text-[10px] font-semibold tracking-[0.1em] uppercase rounded-full shadow-sm">
              {discount}% Off
            </span>
          )}
          {product.personalized && !product.isNew && discount === 0 && (
            <span className="px-3 py-1 bg-pearl/95 text-mutedrose text-[10px] font-semibold tracking-[0.12em] uppercase rounded-full shadow-sm">
              Personalizable
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={wished}
          className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm ${
            wished
              ? 'bg-dusty text-white scale-100'
              : 'bg-pearl/90 text-espresso/70 hover:bg-dusty hover:text-white'
          }`}
        >
          <Heart size={18} className={wished ? 'fill-current' : ''} />
        </button>

        {/* Hover actions */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hidden sm:block">
          <div className="flex gap-2">
            <button
              onClick={() => onQuickView(product)}
              className="flex-1 bg-pearl/95 backdrop-blur text-espresso py-3 rounded-full text-xs font-semibold tracking-wide hover:bg-white transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <Eye size={15} /> Quick View
            </button>
            <button
              onClick={() => addToCart(product.id)}
              className="flex-1 bg-dusty text-white py-3 rounded-full text-xs font-semibold tracking-wide hover:bg-mutedrose transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <ShoppingBag size={15} /> Add to Bag
            </button>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <p className="text-[11px] tracking-[0.18em] uppercase text-mutedrose/80 font-medium mb-1.5">{product.category}</p>
        <h3 className="font-heading text-lg text-espresso leading-snug mb-2 min-h-[3.2rem] line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-base font-semibold text-espresso">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-sm text-espresso/40 line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>

        {/* Mobile actions */}
        <div className="mt-4 flex gap-2 sm:hidden">
          <button
            onClick={() => onQuickView(product)}
            className="flex-1 border border-taupe/60 text-espresso py-2.5 rounded-full text-xs font-medium hover:bg-blush transition-colors"
          >
            Quick View
          </button>
          <button
            onClick={() => addToCart(product.id)}
            className="flex-1 bg-dusty text-white py-2.5 rounded-full text-xs font-medium hover:bg-mutedrose transition-colors"
          >
            Add to Bag
          </button>
        </div>
      </div>
    </motion.article>
  );
}

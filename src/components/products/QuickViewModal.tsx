import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingBag, Star, Minus, Plus } from 'lucide-react';
import type { Product } from '../../types';
import { useStore } from '../../hooks/useStore';
import { formatPrice } from '../../utils/format';

interface Props {
  product: Product | null;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: Props) {
  const { addToCart, decrementFromCart, getCartQuantity, toggleWishlist, isWishlisted } = useStore();

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  const wished = product ? isWishlisted(product.id) : false;
  const qty = product ? getCartQuantity(product.id) : 0;

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" aria-label={product.name}>
          <motion.div
            className="absolute inset-0 bg-espresso/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="relative bg-pearl w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-lifted grid md:grid-cols-2"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28 }}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-pearl/90 border border-taupe/30 flex items-center justify-center text-espresso hover:bg-blush transition-colors"
              aria-label="Close quick view"
            >
              <X size={20} />
            </button>

            <div className="bg-blush aspect-square md:aspect-auto md:min-h-[520px]">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>

            <div className="p-6 sm:p-8 md:p-10 flex flex-col justify-center">
              <p className="text-xs tracking-[0.22em] uppercase text-mutedrose font-semibold mb-3">{product.category}</p>
              <h2 className="font-heading text-3xl sm:text-4xl text-espresso leading-tight mb-4">{product.name}</h2>

              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1 text-dusty">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={15} className={i < Math.round(product.rating) ? 'fill-current' : 'text-taupe'} />
                  ))}
                </div>
                <span className="text-sm text-espresso/65">{product.rating} ({product.reviewCount} reviews)</span>
              </div>

              <div className="flex items-baseline gap-3 mb-5">
                <span className="font-heading text-3xl text-espresso">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-lg text-espresso/40 line-through">{formatPrice(product.originalPrice)}</span>
                    <span className="text-sm text-mutedrose font-medium">
                      Save {formatPrice(product.originalPrice - product.price)}
                    </span>
                  </>
                )}
              </div>

              <p className="text-espresso/75 leading-relaxed mb-6">{product.description}</p>

              {product.personalized && (
                <div className="mb-6 p-4 bg-blush rounded-xl border border-rosebeige/40">
                  <p className="text-sm text-espresso font-medium mb-1">This piece can be personalized.</p>
                  <p className="text-xs text-espresso/65">Share your name, photo, or message after placing your order — we'll craft it just for you.</p>
                </div>
              )}

              <div className="flex gap-3 mt-auto">
                {qty > 0 ? (
                  <div className="flex-1 h-14 bg-dusty text-white rounded-full flex items-center justify-between px-2">
                    <button
                      onClick={() => decrementFromCart(product.id)}
                      aria-label={`Decrease quantity of ${product.name}`}
                      className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 transition-colors flex items-center justify-center"
                    >
                      <Minus size={18} />
                    </button>
                    <span className="font-semibold text-lg tabular-nums" aria-live="polite">{qty}</span>
                    <button
                      onClick={() => addToCart(product.id)}
                      aria-label={`Increase quantity of ${product.name}`}
                      className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 transition-colors flex items-center justify-center"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => addToCart(product.id)}
                    className="flex-1 bg-dusty text-white py-3.5 rounded-full font-medium hover:bg-mutedrose transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingBag size={18} /> Add to Bag
                  </button>
                )}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
                  aria-pressed={wished}
                  className={`w-14 h-14 rounded-full border flex items-center justify-center transition-all ${
                    wished
                      ? 'bg-dusty border-dusty text-white'
                      : 'border-taupe text-espresso/70 hover:border-dusty hover:text-mutedrose'
                  }`}
                >
                  <Heart size={20} className={wished ? 'fill-current' : ''} />
                </button>
              </div>

              <p className="mt-6 text-xs text-espresso/55">
                Handmade with care. Slight variations make each piece uniquely yours.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

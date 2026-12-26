import { AnimatePresence, motion } from 'framer-motion';
import { X, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { formatPrice } from '../../utils/format';

export default function CartDrawer() {
  const { isCartOpen, setIsCartOpen, cartItemsDetailed, cartTotal, removeFromCart } = useStore();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-espresso/30 backdrop-blur-[2px] z-[80]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
          />
          <motion.aside
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-pearl z-[90] shadow-lifted flex flex-col"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            aria-label="Shopping bag"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-taupe/40">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-dusty" />
                <h2 className="font-heading text-2xl text-espresso">Your Bag</h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-full hover:bg-blush transition-colors text-espresso"
                aria-label="Close bag"
              >
                <X size={22} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cartItemsDetailed.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-blush flex items-center justify-center mb-5">
                    <ShoppingBag className="text-dusty" size={28} />
                  </div>
                  <p className="font-heading text-xl text-espresso mb-2">Your bag is empty</p>
                  <p className="text-sm text-espresso/70 max-w-xs">
                    Discover something beautiful and handcrafted, made just for you.
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="mt-6 px-6 py-3 bg-dusty text-white rounded-full text-sm font-medium hover:bg-mutedrose transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-taupe/30">
                  {cartItemsDetailed.map((item) => (
                    <li key={item.productId} className="py-4 flex gap-4">
                      <div className="w-24 h-28 bg-blush rounded-lg overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-heading text-base text-espresso leading-snug pr-2">{item.name}</h3>
                        <p className="text-sm text-espresso/70 mt-1">Qty: {item.quantity}</p>
                        <p className="text-sm font-medium text-espresso mt-2">{formatPrice(item.price * item.quantity)}</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.productId)}
                        className="self-start p-2 text-espresso/40 hover:text-mutedrose transition-colors"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={18} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cartItemsDetailed.length > 0 && (
              <div className="border-t border-taupe/40 px-6 py-5 bg-pearl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-espresso/70">Subtotal</span>
                  <span className="font-heading text-xl text-espresso">{formatPrice(cartTotal)}</span>
                </div>
                <p className="text-xs text-espresso/60 mb-4">Shipping and taxes calculated at checkout. (Checkout coming in Phase 2)</p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-3.5 bg-dusty text-white rounded-full font-medium hover:bg-mutedrose transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '../../types';
import ProductCard from './ProductCard';

interface Props {
  products: Product[];
  onQuickView: (product: Product) => void;
}

export default function ProductCarousel({ products, onQuickView }: Props) {
  const scroller = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    const el = scroller.current;
    if (!el) return;
    const amount = el.clientWidth * 0.75;
    el.scrollBy({ left: dir * amount, behavior: 'smooth' });
  };

  return (
    <div className="relative">
      <div className="hidden md:flex absolute -top-[72px] right-0 gap-2">
        <button
          onClick={() => scroll(-1)}
          aria-label="Scroll left"
          className="w-11 h-11 rounded-full border border-taupe/60 bg-pearl text-espresso hover:bg-dusty hover:text-white hover:border-dusty transition-all flex items-center justify-center"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={() => scroll(1)}
          aria-label="Scroll right"
          className="w-11 h-11 rounded-full border border-taupe/60 bg-pearl text-espresso hover:bg-dusty hover:text-white hover:border-dusty transition-all flex items-center justify-center"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div
        ref={scroller}
        className="flex gap-5 sm:gap-6 overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory pb-2 -mx-4 px-4 sm:mx-0 sm:px-0"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="min-w-[78%] xs:min-w-[70%] sm:min-w-[46%] md:min-w-[32%] lg:min-w-[calc(25%-18px)] snap-start"
          >
            <ProductCard product={product} onQuickView={onQuickView} />
          </div>
        ))}
      </div>
    </div>
  );
}

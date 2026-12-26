import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { categories } from '../../data/categories';

export default function CategorySection() {
  return (
    <section className="py-20 sm:py-24 lg:py-28 bg-pearl" id="categories">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.28em] uppercase text-mutedrose font-semibold mb-4">
              <span className="w-8 h-px bg-dusty" />
              Shop by Category
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-espresso leading-tight text-balance">
              Find something made for your moment.
            </h2>
            <p className="mt-4 text-espresso/70 text-base sm:text-lg leading-relaxed max-w-xl">
              Explore our handcrafted collections, each one created with care, character, and a personal touch.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-mutedrose hover:text-espresso transition-colors group self-start md:self-auto"
          >
            View All Collections
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-7">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: index * 0.07, ease: 'easeOut' }}
            >
              <Link
                to={`/category/${cat.slug}`}
                className="group block relative rounded-2xl sm:rounded-3xl overflow-hidden bg-powder aspect-[3/4] sm:aspect-[4/5] shadow-card hover:shadow-lifted transition-all duration-500"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent" />
                <div className="absolute inset-0 p-3 sm:p-6 lg:p-7 flex flex-col justify-end">
                  <p className="text-pearl/75 text-[9px] sm:text-xs tracking-[0.16em] sm:tracking-[0.2em] uppercase mb-1 sm:mb-2">
                    {cat.subcategories.length} {cat.subcategories.length === 1 ? 'Collection' : 'Collections'}
                  </p>
                  <h3 className="font-heading text-base sm:text-2xl lg:text-3xl text-pearl mb-1 sm:mb-2 leading-tight">{cat.name}</h3>
                  <p className="text-pearl/80 text-[11px] sm:text-sm leading-relaxed max-w-xs mb-2 sm:mb-5 line-clamp-2 hidden min-[420px]:block sm:block">
                    {cat.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-sm font-medium text-pearl group-hover:gap-3 transition-all">
                    <span className="hidden sm:inline">Explore Collection</span>
                    <span className="sm:hidden">Explore</span>
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1 sm:w-4 sm:h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

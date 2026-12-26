import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative bg-blush overflow-hidden grain-overlay">
      {/* decorative blobs */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-powder rounded-full blur-3xl opacity-70 pointer-events-none" />
      <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-rosebeige/40 rounded-full blur-3xl opacity-60 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-6 items-center min-h-[calc(100vh-120px)] py-12 lg:py-8">
          {/* Copy */}
          <div className="relative z-10 max-w-xl lg:py-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm tracking-[0.28em] uppercase text-mutedrose font-semibold mb-6">
                <span className="w-8 h-px bg-dusty" />
                Premium Handmade & Personalized
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] text-espresso text-balance"
            >
              Where Creativity{' '}
              <span className="relative inline-block text-mutedrose italic">
                Finds
                <svg className="absolute -bottom-1 left-0 w-full h-3 text-rosebeige/70" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M1 9C30 4 60 2 100 5C140 8 170 7 199 3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>{' '}
              a Home.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              className="mt-6 sm:mt-8 text-base sm:text-lg text-espresso/75 leading-relaxed max-w-lg"
            >
              Discover thoughtfully handcrafted art, personalized treasures, and beautiful gifts created to make every moment special.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.32, ease: 'easeOut' }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-dusty text-white px-7 sm:px-8 py-4 rounded-full font-medium hover:bg-mutedrose transition-all duration-300 shadow-sm hover:shadow-lifted group"
              >
                Explore Collections
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/category/personalized-accessories"
                className="inline-flex items-center gap-2 px-7 sm:px-8 py-4 rounded-full font-medium border border-espresso/20 text-espresso hover:border-dusty hover:text-mutedrose hover:bg-white/60 transition-all duration-300"
              >
                Discover Personalized Gifts
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.55 }}
              className="mt-12 flex items-center gap-8 sm:gap-10"
            >
              <div>
                <p className="font-heading text-2xl sm:text-3xl text-espresso">27+</p>
                <p className="text-xs sm:text-sm text-espresso/60 mt-1">Art & Gift Types</p>
              </div>
              <div className="w-px h-10 bg-taupe" />
              <div>
                <p className="font-heading text-2xl sm:text-3xl text-espresso">100%</p>
                <p className="text-xs sm:text-sm text-espresso/60 mt-1">Handcrafted</p>
              </div>
              <div className="w-px h-10 bg-taupe" />
              <div>
                <p className="font-heading text-2xl sm:text-3xl text-espresso">Made</p>
                <p className="text-xs sm:text-sm text-espresso/60 mt-1">With Love</p>
              </div>
            </motion.div>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.15, ease: 'easeOut' }}
            className="relative lg:h-[82vh] min-h-[420px]"
          >
            <div className="absolute inset-0 rounded-[2rem] overflow-hidden shadow-lifted">
              <img
                src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=1600&auto=format&fit=crop"
                alt="Beautifully wrapped handmade gifts and artisan creations"
                className="w-full h-full object-cover"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/20 via-transparent to-transparent" />
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="absolute -bottom-5 -left-2 sm:left-6 bg-pearl/95 backdrop-blur rounded-2xl p-4 sm:p-5 shadow-lifted border border-taupe/30 max-w-[260px]"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-powder flex items-center justify-center text-dusty flex-shrink-0">
                  <Sparkles size={18} />
                </div>
                <div>
                  <p className="font-heading text-base text-espresso leading-snug">Handcrafted with Love</p>
                  <p className="text-xs text-espresso/65 mt-1 leading-relaxed">Every piece is made to be remembered.</p>
                </div>
              </div>
            </motion.div>

            {/* Floating tag */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="absolute top-6 right-6 bg-pearl/90 backdrop-blur px-4 py-2.5 rounded-full shadow-soft border border-taupe/30"
            >
              <p className="text-xs font-medium tracking-wide text-espresso">
                <span className="text-dusty mr-1">●</span> New collections arriving
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

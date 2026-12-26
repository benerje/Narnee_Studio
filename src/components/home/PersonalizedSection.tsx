import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';

const showcases = [
  'Personalized Photo Frames',
  'Customized Name Boards',
  'Photo Thread Art',
  'Resin Keepsakes',
  'Customized Invitation Cards',
];

export default function PersonalizedSection() {
  return (
    <section className="py-20 sm:py-24 bg-blush overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image collage */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-3xl overflow-hidden aspect-[3/4] shadow-soft">
                  <img
                    src="https://images.unsplash.com/photo-1604176354204-9268737828e4?q=80&w=900&auto=format&fit=crop"
                    alt="Personalized resin keepsake with florals"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden aspect-[4/3] shadow-soft">
                  <img
                    src="https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=900&auto=format&fit=crop"
                    alt="Personalized stationery and invitation details"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-3xl overflow-hidden aspect-[4/3] shadow-soft">
                  <img
                    src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?q=80&w=900&auto=format&fit=crop"
                    alt="Handcrafted photo thread art in progress"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden aspect-[3/4] shadow-soft">
                  <img
                    src="https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=900&auto=format&fit=crop"
                    alt="Personalized home frame and decor"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Floating note */}
            <div className="absolute -bottom-4 right-4 sm:right-8 bg-pearl rounded-2xl px-5 py-4 shadow-lifted border border-taupe/30 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-powder flex items-center justify-center text-dusty">
                <Heart size={18} className="fill-current" />
              </div>
              <div>
                <p className="font-heading text-espresso text-base">Made for them.</p>
                <p className="text-xs text-espresso/60">Made by hand.</p>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:pl-4"
          >
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.28em] uppercase text-mutedrose font-semibold mb-4">
              <span className="w-8 h-px bg-dusty" />
              The Personal Touch
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-espresso leading-tight text-balance">
              Not Just a Gift.{' '}
              <span className="text-mutedrose italic">A Memory That Lasts.</span>
            </h2>
            <p className="mt-6 text-espresso/75 text-base sm:text-lg leading-relaxed max-w-lg">
              Turn your favourite memories and imagination into beautiful personalized creations made especially for the people you love.
            </p>

            <ul className="mt-8 space-y-4">
              {showcases.map((item) => (
                <li key={item} className="flex items-center gap-3 text-espresso/85">
                  <span className="w-1.5 h-1.5 rounded-full bg-dusty flex-shrink-0" />
                  <span className="text-sm sm:text-base">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link
                to="/category/personalized-accessories"
                className="inline-flex items-center gap-2 bg-dusty text-white px-7 py-4 rounded-full font-medium hover:bg-mutedrose transition-all duration-300 shadow-sm hover:shadow-lifted group"
              >
                Explore Personalized Gifts
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <p className="text-sm text-espresso/60 italic font-heading">
                "Designed to Be Remembered."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

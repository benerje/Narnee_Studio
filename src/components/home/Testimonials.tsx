import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { testimonials } from '../../data/testimonials';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(next, 5000);
    return () => window.clearInterval(id);
  }, [paused]);

  const t = testimonials[index];

  return (
    <section className="py-20 sm:py-24 bg-blush/60 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.28em] uppercase text-mutedrose font-semibold mb-4">
              <span className="w-8 h-px bg-dusty" />
              Testimonials
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-espresso leading-tight">
              Stories Behind Every Creation.
            </h2>
            <p className="mt-4 text-espresso/70 leading-relaxed">
              Every handmade piece carries a story — of the person who made it, and the person who received it.
            </p>
            <p className="mt-3 text-xs text-espresso/50 italic">
              * Sample testimonials shown for demonstration.
            </p>

            <div className="flex items-center gap-3 mt-8">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-full border border-taupe/60 bg-pearl text-espresso hover:bg-dusty hover:text-white hover:border-dusty transition-all flex items-center justify-center"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={next}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-full border border-taupe/60 bg-pearl text-espresso hover:bg-dusty hover:text-white hover:border-dusty transition-all flex items-center justify-center"
              >
                <ChevronRight size={20} />
              </button>
              <div className="flex items-center gap-2 ml-3">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${i === index ? 'w-6 bg-dusty' : 'w-2 bg-taupe hover:bg-rosebeige'}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div
            className="lg:col-span-8"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="relative bg-pearl rounded-3xl border border-taupe/30 shadow-soft p-8 sm:p-10 lg:p-12 min-h-[320px]">
              <Quote size={40} className="text-rosebeige/60 mb-4" aria-hidden="true" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="flex items-center gap-1 text-dusty mb-5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={16} className={i < t.rating ? 'fill-current' : 'text-taupe'} />
                    ))}
                  </div>
                  <p className="font-heading text-xl sm:text-2xl text-espresso leading-relaxed mb-8">
                    “{t.review}”
                  </p>
                  <div className="flex items-center gap-4">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-powder"
                      loading="lazy"
                    />
                    <div>
                      <p className="font-semibold text-espresso">{t.name}</p>
                      <p className="text-sm text-espresso/60">{t.location}</p>
                      <p className="text-xs text-mutedrose mt-1">Purchased: {t.product}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

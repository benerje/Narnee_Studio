import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Instagram, X, ChevronLeft, ChevronRight } from 'lucide-react';

const INSTAGRAM_URL = 'https://www.instagram.com/narneestudio';

const images = [
  {
    src: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?q=80&w=1400&auto=format&fit=crop',
    alt: 'Handmade creative process with art tools',
    caption: 'Where every detail is crafted by hand.',
    span: 'sm:col-span-2 sm:row-span-2',
    aspect: 'aspect-square',
  },
  {
    src: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=1400&auto=format&fit=crop',
    alt: 'Floral art painting',
    caption: 'Art that brings spaces to life.',
    span: '',
    aspect: 'aspect-[4/5] sm:aspect-square',
  },
  {
    src: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=1400&auto=format&fit=crop',
    alt: 'Beautifully wrapped gift hamper',
    caption: 'Gifts wrapped with love and care.',
    span: '',
    aspect: 'aspect-[4/5] sm:aspect-square',
  },
  {
    src: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=1400&auto=format&fit=crop',
    alt: 'Resin art creation',
    caption: 'Personalized keepsakes, made to last.',
    span: '',
    aspect: 'aspect-[4/5] sm:aspect-square',
  },
  {
    src: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1400&auto=format&fit=crop',
    alt: 'Warm home decor styling',
    caption: 'Handmade touches for warm homes.',
    span: '',
    aspect: 'aspect-[4/5] sm:aspect-square',
  },
  {
    src: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?q=80&w=1400&auto=format&fit=crop',
    alt: 'Personalized handmade keepsake',
    caption: 'Memories, beautifully preserved.',
    span: 'sm:col-span-2 lg:col-span-1',
    aspect: 'aspect-[4/5] sm:aspect-square',
  },
];

export default function InstagramSection() {
  const [active, setActive] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);

  const close = () => setActive(null);
  const prev = () => setActive((i) => (i === null ? 0 : (i - 1 + images.length) % images.length));
  const next = () => setActive((i) => (i === null ? 0 : (i + 1) % images.length));

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active]);

  useEffect(() => {
    if (active === null || paused) return;
    const id = window.setInterval(() => {
      setActive((i) => (i === null ? 0 : (i + 1) % images.length));
    }, 2800);
    return () => window.clearInterval(id);
  }, [active, paused]);

  return (
    <section className="py-20 sm:py-24 bg-pearl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 text-xs tracking-[0.28em] uppercase text-mutedrose font-semibold mb-4">
            <span className="w-8 h-px bg-dusty" />
            @narneestudio
            <span className="w-8 h-px bg-dusty" />
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-espresso leading-tight">
            A Peek Into Our Creative World.
          </h2>
          <p className="mt-4 text-espresso/70 text-base sm:text-lg leading-relaxed">
            From the workbench to the wrapping table — little glimpses of how our handmade stories come to life.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {images.map((img, i) => (
            <motion.button
              key={img.src + i}
              type="button"
              onClick={() => { setActive(i); setPaused(false); }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className={`group relative overflow-hidden rounded-2xl bg-powder block ${img.span} ${img.aspect} text-left`}
              aria-label={`Open gallery: ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/35 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <div className="w-12 h-12 rounded-full bg-pearl/95 flex items-center justify-center text-espresso shadow-soft">
                    <Instagram size={22} />
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 text-mutedrose hover:text-espresso font-medium transition-colors group"
          >
            <span className="w-10 h-10 rounded-full border border-dusty/50 flex items-center justify-center group-hover:bg-dusty group-hover:text-white group-hover:border-dusty transition-all">
              <Instagram size={18} />
            </span>
            <span className="font-heading text-lg">Follow Our Creative Journey</span>
          </a>
        </div>
      </div>

      {/* Moving carousel lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[95] bg-espresso/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            aria-modal="true"
            role="dialog"
            aria-label="Creative gallery carousel"
          >
            <motion.div
              className="relative w-full max-w-5xl bg-pearl rounded-3xl overflow-hidden shadow-lifted"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-taupe/30 bg-pearl">
                <div>
                  <p className="font-heading text-lg sm:text-xl text-espresso">NarneeStudio Creative World</p>
                  <p className="text-xs text-espresso/55 mt-0.5">A moving glimpse of our handmade moments</p>
                </div>
                <button
                  onClick={close}
                  className="w-10 h-10 rounded-full border border-taupe/40 flex items-center justify-center text-espresso hover:bg-blush transition-colors"
                  aria-label="Close gallery"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="relative bg-powder">
                <div className="aspect-[4/5] sm:aspect-[16/9] max-h-[72vh] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={images[active].src}
                      src={images[active].src}
                      alt={images[active].alt}
                      className="w-full h-full object-contain bg-[#f7efee]"
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -40 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                    />
                  </AnimatePresence>
                </div>

                <button
                  onClick={prev}
                  className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-pearl/90 border border-taupe/30 text-espresso hover:bg-dusty hover:text-white hover:border-dusty transition-all flex items-center justify-center shadow-soft"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  onClick={next}
                  className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-pearl/90 border border-taupe/30 text-espresso hover:bg-dusty hover:text-white hover:border-dusty transition-all flex items-center justify-center shadow-soft"
                  aria-label="Next image"
                >
                  <ChevronRight size={22} />
                </button>

                <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-6 flex items-end justify-between gap-4 pointer-events-none">
                  <div className="bg-pearl/90 backdrop-blur rounded-2xl px-4 py-3 shadow-soft max-w-md pointer-events-auto">
                    <p className="font-heading text-espresso text-base sm:text-lg leading-snug">{images[active].caption}</p>
                    <p className="text-xs text-espresso/60 mt-1">{active + 1} / {images.length}</p>
                  </div>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="hidden sm:inline-flex items-center gap-2 bg-espresso text-pearl px-4 py-2.5 rounded-full text-sm hover:bg-mutedrose transition-colors pointer-events-auto"
                  >
                    <Instagram size={16} /> View on Instagram
                  </a>
                </div>
              </div>

              {/* Thumbnails / progress */}
              <div className="px-4 sm:px-6 py-4 bg-pearl border-t border-taupe/20">
                <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                  {images.map((img, i) => (
                    <button
                      key={img.src + i}
                      onClick={() => setActive(i)}
                      className={`relative flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border-2 transition-all ${
                        i === active ? 'border-dusty ring-2 ring-dusty/20' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                      aria-label={`Go to image ${i + 1}`}
                      aria-current={i === active}
                    >
                      <img src={img.src} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

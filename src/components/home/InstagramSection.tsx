import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';

const INSTAGRAM_URL = 'https://www.instagram.com/narneestudio';

const images = [
  {
    src: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?q=80&w=900&auto=format&fit=crop',
    alt: 'Handmade creative process with art tools',
    span: 'sm:col-span-2 sm:row-span-2',
    aspect: 'aspect-square',
  },
  {
    src: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=900&auto=format&fit=crop',
    alt: 'Floral art painting',
    span: '',
    aspect: 'aspect-[4/5] sm:aspect-square',
  },
  {
    src: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=900&auto=format&fit=crop',
    alt: 'Beautifully wrapped gift hamper',
    span: '',
    aspect: 'aspect-[4/5] sm:aspect-square',
  },
  {
    src: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=900&auto=format&fit=crop',
    alt: 'Resin art creation',
    span: '',
    aspect: 'aspect-[4/5] sm:aspect-square',
  },
  {
    src: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=900&auto=format&fit=crop',
    alt: 'Warm home decor styling',
    span: '',
    aspect: 'aspect-[4/5] sm:aspect-square',
  },
  {
    src: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?q=80&w=900&auto=format&fit=crop',
    alt: 'Personalized handmade keepsake',
    span: 'sm:col-span-2 lg:col-span-1',
    aspect: 'aspect-[4/5] sm:aspect-square',
  },
];

export default function InstagramSection() {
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
            <motion.a
              key={img.src + i}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className={`group relative overflow-hidden rounded-2xl bg-powder block ${img.span} ${img.aspect}`}
              aria-label={`Open NarneeStudio Instagram: ${img.alt}`}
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
            </motion.a>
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
    </section>
  );
}

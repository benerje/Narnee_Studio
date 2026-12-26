import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const occasions = [
  {
    name: 'Birthday',
    slug: 'birthday',
    description: 'Make their day unforgettable with a gift made just for them.',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1000&auto=format&fit=crop',
  },
  {
    name: 'Wedding & Anniversary',
    slug: 'wedding',
    description: 'Celebrate love with keepsakes as timeless as the bond.',
    image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1000&auto=format&fit=crop',
  },
  {
    name: 'Newborn Baby',
    slug: 'newborn',
    description: 'Welcome little ones with gentle, thoughtful handmade treasures.',
    image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=1000&auto=format&fit=crop',
  },
  {
    name: 'Proposal',
    slug: 'proposal',
    description: 'Set the scene for a "yes" with something beautifully personal.',
    image: 'https://images.unsplash.com/photo-1529636798458-92182e662485?q=80&w=1000&auto=format&fit=crop',
  },
  {
    name: 'Housewarming',
    slug: 'housewarming',
    description: 'Gift warmth and character for the place they call home.',
    image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?q=80&w=1000&auto=format&fit=crop',
  },
  {
    name: 'Special Moments',
    slug: 'special-moments',
    description: 'For the little milestones and big memories that deserve more.',
    image: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=1000&auto=format&fit=crop',
  },
];

export default function OccasionSection() {
  return (
    <section className="py-20 sm:py-24 bg-pearl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <span className="inline-flex items-center gap-2 text-xs tracking-[0.28em] uppercase text-mutedrose font-semibold mb-4">
            <span className="w-8 h-px bg-dusty" />
            Shop by Occasion
            <span className="w-8 h-px bg-dusty" />
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-espresso leading-tight">
            Make Every Occasion More Beautiful.
          </h2>
          <p className="mt-4 text-espresso/70 text-base sm:text-lg leading-relaxed">
            The perfect handmade gift for every celebration, big or small.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {occasions.map((occasion, index) => (
            <motion.div
              key={occasion.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
            >
              <Link
                to={`/shop?occasion=${occasion.slug}`}
                className="group relative block rounded-3xl overflow-hidden aspect-[4/3.8] bg-powder shadow-card hover:shadow-lifted transition-all duration-500"
              >
                <img
                  src={occasion.image}
                  alt={occasion.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/15 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <h3 className="font-heading text-2xl text-pearl mb-1.5">{occasion.name}</h3>
                  <p className="text-pearl/80 text-sm leading-relaxed mb-4 max-w-xs">{occasion.description}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-pearl">
                    Explore Gifts
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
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

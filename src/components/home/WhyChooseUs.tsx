import { motion } from 'framer-motion';
import { HeartHandshake, Sparkles, PenTool, Gift } from 'lucide-react';

const features = [
  {
    icon: HeartHandshake,
    title: 'Made With Love',
    description: 'Every creation is handcrafted with patience, care, and a genuine love for the art.',
  },
  {
    icon: Sparkles,
    title: 'Unique Handmade Creations',
    description: 'No two pieces are ever the same — each one carries its own character and charm.',
  },
  {
    icon: PenTool,
    title: 'Personalized for You',
    description: 'From names to memories, we customize your gifts to make them truly personal.',
  },
  {
    icon: Gift,
    title: 'Thoughtfully Packed',
    description: 'Beautifully wrapped and safely packed, so your gift arrives as special as it feels.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 sm:py-24 bg-pearl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <span className="inline-flex items-center gap-2 text-xs tracking-[0.28em] uppercase text-mutedrose font-semibold mb-4">
            <span className="w-8 h-px bg-dusty" />
            Why NarneeStudio
            <span className="w-8 h-px bg-dusty" />
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-espresso leading-tight">
            The NarneeStudio Promise.
          </h2>
          <p className="mt-4 text-espresso/70 text-base sm:text-lg leading-relaxed">
            More than a gift shop — a place where creativity is crafted into something meaningful.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="bg-white/70 border border-taupe/30 rounded-3xl p-7 sm:p-8 text-center hover:shadow-soft hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-powder flex items-center justify-center text-dusty mx-auto mb-5">
                  <Icon size={26} strokeWidth={1.6} />
                </div>
                <h3 className="font-heading text-xl text-espresso mb-3">{feature.title}</h3>
                <p className="text-sm text-espresso/70 leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

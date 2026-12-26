import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';

const content: Record<string, { title: string; subtitle: string; body: JSX.Element }> = {
  contact: {
    title: 'Contact Us',
    subtitle: "We'd love to hear from you.",
    body: (
      <div className="space-y-6">
        <p className="text-espresso/75 leading-relaxed">
          Have a question, a custom request, or need help with an order? Reach out — we're happy to help you create something beautiful.
        </p>
        <div className="space-y-4 text-espresso/80">
          <p className="flex items-center gap-3"><Mail size={18} className="text-dusty" /> hello@narneestudio.in</p>
          <p className="flex items-center gap-3"><Phone size={18} className="text-dusty" /> +91 98765 43210</p>
          <p className="flex items-center gap-3"><MapPin size={18} className="text-dusty" /> Tamil Nadu, India</p>
        </div>
        <div className="bg-blush rounded-2xl p-6 border border-taupe/30">
          <p className="font-heading text-lg text-espresso mb-2">Custom & personalized orders</p>
          <p className="text-sm text-espresso/70 leading-relaxed">For personalized gifts, share your name, photo, or idea with us and we'll craft it with care. Custom order flow will be available in a future update.</p>
        </div>
      </div>
    ),
  },
  faqs: {
    title: 'Frequently Asked Questions',
    subtitle: 'A few helpful answers.',
    body: (
      <div className="space-y-6">
        {[
          ['Do you take personalized orders?', 'Yes. Many of our creations can be personalized with names, photos, messages, or custom details. Look for the "Personalizable" label on products.'],
          ['Are all products handmade?', 'Yes. Every NarneeStudio piece is handmade with care, which means small variations make each one uniquely yours.'],
          ['How long does a custom order take?', 'It depends on the product and customization. We’ll confirm timelines when you place a custom request. (Full order tracking comes in Phase 3.)'],
          ['Do you ship across India?', 'We plan to offer shipping across India. Detailed shipping options will be available at checkout in a future phase.'],
        ].map(([q, a]) => (
          <div key={q} className="border-b border-taupe/30 pb-5">
            <h3 className="font-heading text-xl text-espresso mb-2">{q}</h3>
            <p className="text-espresso/70 leading-relaxed text-sm sm:text-base">{a}</p>
          </div>
        ))}
      </div>
    ),
  },
  shipping: {
    title: 'Shipping Policy',
    subtitle: 'Delivering handmade beauty with care.',
    body: (
      <div className="space-y-4 text-espresso/75 leading-relaxed">
        <p>We carefully pack every NarneeStudio creation to ensure it reaches you safely and beautifully.</p>
        <p><strong className="text-espresso font-medium">Processing time:</strong> Handmade and personalized orders may require additional time for crafting. Estimated timelines will be shared at order confirmation.</p>
        <p><strong className="text-espresso font-medium">Delivery:</strong> We aim to deliver across India. Shipping rates and delivery windows will be shown during checkout when online ordering launches.</p>
        <p><strong className="text-espresso font-medium">Packaging:</strong> Every order is thoughtfully packed to protect your product and make unboxing feel special.</p>
        <p className="text-sm text-espresso/55">Note: This is a Phase 1 demo storefront. Full checkout and shipping calculation will be introduced in future phases.</p>
      </div>
    ),
  },
  returns: {
    title: 'Returns & Refunds',
    subtitle: 'Fair, simple, and transparent.',
    body: (
      <div className="space-y-4 text-espresso/75 leading-relaxed">
        <p>We want you to love your NarneeStudio creation.</p>
        <p><strong className="text-espresso font-medium">Handmade items:</strong> Because each piece is handmade, slight variations in color, texture, or finish are natural and part of the charm.</p>
        <p><strong className="text-espresso font-medium">Damaged items:</strong> If your order arrives damaged, please contact us within 48 hours of delivery with photos and we’ll make it right.</p>
        <p><strong className="text-espresso font-medium">Personalized orders:</strong> Custom/personalized items may not be eligible for return unless there is a defect or damage.</p>
        <p className="text-sm text-espresso/55">Note: Detailed return workflows will be available once order management launches in a future phase.</p>
      </div>
    ),
  },
  'our-story': {
    title: 'Our Story',
    subtitle: 'Where creativity finds a home.',
    body: (
      <div className="space-y-4 text-espresso/75 leading-relaxed">
        <p>NarneeStudio was born from a simple belief: the most meaningful gifts are the ones made by hand.</p>
        <p>We create handmade art, personalized keepsakes, and thoughtful hampers that celebrate the people and moments that matter most. Every piece is crafted with patience, care, and a love for detail — because we know a gift can hold a memory.</p>
        <p>From resin keepsakes and thread art to curated hampers and custom decor, our work blends creativity with a personal touch. No two creations are ever exactly the same, and that's what makes them special.</p>
        <p className="font-heading text-xl text-mutedrose italic pt-2">"Handcrafted with Love. Designed to Be Remembered."</p>
      </div>
    ),
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Your trust matters to us.',
    body: (
      <div className="space-y-4 text-espresso/75 leading-relaxed">
        <p>NarneeStudio respects your privacy. This demo site collects minimal information.</p>
        <p><strong className="text-espresso font-medium">Information you provide:</strong> If you subscribe to our newsletter, we collect your email address to send updates (demo only in Phase 1).</p>
        <p><strong className="text-espresso font-medium">Local storage:</strong> We store wishlist and shopping bag items locally in your browser to improve your experience.</p>
        <p><strong className="text-espresso font-medium">No payments:</strong> This Phase 1 demo does not process payments or collect payment information.</p>
        <p className="text-sm text-espresso/55">A full privacy policy will be published before production commerce launch.</p>
      </div>
    ),
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'The simple stuff.',
    body: (
      <div className="space-y-4 text-espresso/75 leading-relaxed">
        <p>By browsing NarneeStudio, you agree to use this website for personal, lawful purposes.</p>
        <p><strong className="text-espresso font-medium">Products:</strong> Product images and descriptions are for demonstration in this Phase 1 build. Handmade items may vary slightly in appearance.</p>
        <p><strong className="text-espresso font-medium">Pricing:</strong> Prices are shown in INR and are for demo purposes.</p>
        <p><strong className="text-espresso font-medium">Intellectual property:</strong> All NarneeStudio branding, designs, and content are the property of NarneeStudio.</p>
        <p className="text-sm text-espresso/55">Complete terms will be provided with the launch of the full e-commerce platform.</p>
      </div>
    ),
  },
};

export default function InfoPage({ page }: { page: keyof typeof content }) {
  const data = content[page];
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-pearl min-h-screen"
    >
      <div className="bg-blush border-b border-taupe/20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <p className="text-xs tracking-[0.25em] uppercase text-mutedrose font-semibold mb-3">
            <Link to="/" className="hover:text-espresso transition-colors">Home</Link>
            <span className="mx-2 text-espresso/30">/</span>
            <span>{data.title}</span>
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl text-espresso">{data.title}</h1>
          <p className="mt-4 text-espresso/70 text-lg">{data.subtitle}</p>
        </div>
      </div>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="bg-white/60 border border-taupe/30 rounded-3xl p-6 sm:p-10">
          {data.body}
        </div>
        <div className="mt-10">
          <Link to="/shop" className="inline-flex items-center gap-2 text-mutedrose hover:text-espresso font-medium transition-colors group">
            Continue shopping <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.main>
  );
}

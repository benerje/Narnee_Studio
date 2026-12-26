import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, CheckCircle2 } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section className="py-20 sm:py-24 bg-blush relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 bg-powder rounded-full blur-3xl opacity-70 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-rosebeige/40 rounded-full blur-3xl opacity-70 translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="bg-pearl/70 backdrop-blur-sm border border-taupe/30 rounded-[2rem] p-8 sm:p-12 lg:p-14 text-center shadow-soft"
        >
          <div className="w-14 h-14 rounded-full bg-powder flex items-center justify-center text-dusty mx-auto mb-6">
            <Mail size={24} />
          </div>
          <span className="inline-flex items-center gap-2 text-xs tracking-[0.28em] uppercase text-mutedrose font-semibold mb-4">
            Join the NarneeStudio Family
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-espresso leading-tight">
            Stay Inspired With NarneeStudio.
          </h2>
          <p className="mt-4 text-espresso/70 text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
            Be the first to discover new collections, creative ideas, and exclusive offers.
          </p>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-8 inline-flex items-center gap-3 bg-white border border-taupe/30 rounded-2xl px-6 py-5 text-left mx-auto"
            >
              <CheckCircle2 className="text-dusty flex-shrink-0" size={24} />
              <div>
                <p className="font-heading text-lg text-espresso">You're on the list!</p>
                <p className="text-sm text-espresso/65">Thank you for joining. We'll bring a little creativity to your inbox.</p>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} className="mt-8 max-w-lg mx-auto" noValidate>
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); if (error) setError(''); }}
                  placeholder="Enter your email address"
                  className={`flex-1 bg-white border rounded-full px-5 py-3.5 text-sm text-espresso placeholder:text-espresso/40 focus:outline-none focus:ring-1 transition-colors ${
                    error ? 'border-mutedrose focus:ring-mutedrose/30' : 'border-taupe/60 focus:border-dusty focus:ring-dusty/30'
                  }`}
                  autoComplete="email"
                />
                <button
                  type="submit"
                  className="bg-dusty text-white px-7 py-3.5 rounded-full font-medium hover:bg-mutedrose transition-colors shadow-sm whitespace-nowrap"
                >
                  Subscribe
                </button>
              </div>
              {error && <p className="mt-3 text-sm text-mutedrose text-left sm:text-center">{error}</p>}
              <p className="mt-4 text-xs text-espresso/50">
                No spam, just beautiful things. Unsubscribe anytime.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

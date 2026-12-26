import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';

const shopLinks = [
  { name: 'Shop All', to: '/shop' },
  { name: 'Arts', to: '/category/arts' },
  { name: 'Fabric Art', to: '/category/fabric-art-collection' },
  { name: 'Hampers', to: '/category/hampers' },
  { name: 'Personalized Gifts', to: '/category/personalized-accessories' },
  { name: 'Home Decor', to: '/category/home-decor' },
  { name: 'Art Supplies', to: '/category/art-supplies' },
];

const supportLinks = [
  { name: 'Contact Us', to: '/contact' },
  { name: 'FAQs', to: '/faqs' },
  { name: 'Shipping Policy', to: '/shipping' },
  { name: 'Returns & Refunds', to: '/returns' },
];

const aboutLinks = [
  { name: 'Our Story', to: '/our-story' },
  { name: 'Privacy Policy', to: '/privacy-policy' },
  { name: 'Terms & Conditions', to: '/terms' },
];

export default function Footer() {
  return (
    <footer className="bg-espresso text-pearl/90">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-block">
              <span className="font-heading text-3xl text-pearl">
                Narnee<span className="text-rosebeige">Studio</span>
              </span>
            </Link>
            <p className="font-heading text-lg text-rosebeige/90 mt-2 italic">
              Where Creativity Finds a Home.
            </p>
            <p className="mt-5 text-sm leading-relaxed text-pearl/70 max-w-sm">
              Premium handmade art and personalized gifts, thoughtfully crafted to celebrate the moments and people you love.
            </p>
            <div className="mt-6 space-y-3 text-sm text-pearl/70">
              <p className="flex items-center gap-3"><MapPin size={16} className="text-rosebeige flex-shrink-0" /> Tamil Nadu, India</p>
              <p className="flex items-center gap-3"><Mail size={16} className="text-rosebeige flex-shrink-0" /> hello@narneestudio.in</p>
              <p className="flex items-center gap-3"><Phone size={16} className="text-rosebeige flex-shrink-0" /> +91 98765 43210</p>
            </div>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://www.instagram.com/narneestudio"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-pearl/20 flex items-center justify-center text-pearl/80 hover:bg-dusty hover:border-dusty hover:text-white transition-all duration-300"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.facebook.com/narneestudio"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-pearl/20 flex items-center justify-center text-pearl/80 hover:bg-dusty hover:border-dusty hover:text-white transition-all duration-300"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full border border-pearl/20 flex items-center justify-center text-pearl/80 hover:bg-dusty hover:border-dusty hover:text-white transition-all duration-300"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Shop */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-lg text-pearl mb-5">Shop</h3>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.to} className="text-sm text-pearl/70 hover:text-rosebeige transition-colors inline-flex items-center gap-1 group">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-lg text-pearl mb-5">Customer Support</h3>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.to} className="text-sm text-pearl/70 hover:text-rosebeige transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-lg text-pearl mb-5">About</h3>
            <ul className="space-y-3">
              {aboutLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.to} className="text-sm text-pearl/70 hover:text-rosebeige transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 p-5 rounded-2xl bg-pearl/5 border border-pearl/10">
              <p className="font-heading text-base text-pearl mb-1">A little note</p>
              <p className="text-xs text-pearl/65 leading-relaxed">
                Every NarneeStudio creation is handmade with care, so small variations make your piece uniquely yours.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-pearl/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-pearl/55 text-center md:text-left">
            © {new Date().getFullYear()} NarneeStudio. All rights reserved. Handcrafted with love in India.
          </p>
          <div className="flex items-center gap-6 text-xs text-pearl/55">
            <Link to="/privacy-policy" className="hover:text-rosebeige transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-rosebeige transition-colors">Terms</Link>
            <a href="https://www.narneestudio.in" className="hover:text-rosebeige transition-colors inline-flex items-center gap-1">
              narneestudio.in <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

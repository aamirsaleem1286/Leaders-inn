'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { useInView } from 'framer-motion';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';
import { siteConfig } from '@/lib/constants';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      ref={ref}
      initial={{ opacity: 0, y: -20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 w-full z-[1000] transition-all duration-300 bg-white/95 backdrop-blur-md shadow-lg ${
        isScrolled
          ? 'shadow-primary/10'
          : 'shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-16">
          <Link
            href="/"
            className="flex items-center gap-2 text-2xl font-bold text-primary hover:text-primary-dark transition-colors z-20"
            aria-label="Leaders Inn Coaching Center - Home"
          >
            <span className="text-3xl">🎓</span>
            Leaders Inn
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className="relative text-sm font-medium text-text hover:text-primary transition-colors after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA Buttons */}
          {/* <div className="hidden md:flex items-center gap-4">
            <Link
              href="/admission"
              className="text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
            >
              Admissions
            </Link>
            <Link
              href="/contact"
              className="bg-primary text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-primary-dark transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40"
            >
              Contact Us
            </Link>
          </div> */}

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg text-text hover:bg-gray-100 transition-colors z-20"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            aria-expanded={isOpen}
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 md:hidden bg-black/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b border-border">
                <span className="text-xl font-bold text-primary">Menu</span>
                <button
                  className="p-2 rounded-lg text-text hover:bg-gray-100 transition-colors"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto py-4 px-4" aria-label="Mobile navigation">
                <div className="space-y-1 mb-8">
                  {siteConfig.navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.path}
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-3 rounded-xl text-base font-medium text-text hover:bg-primary/5 hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>

                <div className="pt-4 border-t border-border space-y-4">
                  <Link
                    href="/admission"
                    onClick={() => setIsOpen(false)}
                    className="block w-full text-center bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-dark transition-colors"
                  >
                    Apply Now
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="block w-full text-center border-2 border-primary text-primary px-6 py-3 rounded-xl font-semibold hover:bg-primary/5 transition-colors"
                  >
                    Contact Us
                  </Link>
                </div>

                <div className="mt-8 pt-6 border-t border-border space-y-4">
                  <div className="flex items-center gap-3 px-4 text-text-secondary">
                    <MapPin size={20} className="text-primary" />
                    <span className="text-sm">{siteConfig.address}</span>
                  </div>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="flex items-center gap-3 px-4 text-text-secondary hover:text-primary transition-colors"
                  >
                    <Phone size={20} className="text-primary" />
                    <span className="text-sm">{siteConfig.phone}</span>
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-3 px-4 text-text-secondary hover:text-primary transition-colors"
                  >
                    <Mail size={20} className="text-primary" />
                    <span className="text-sm">{siteConfig.email}</span>
                  </a>
                </div>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
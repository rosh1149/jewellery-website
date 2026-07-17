'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { siteConfig } from '@/site.config';

export function MobileMenu() {
  const { isMenuOpen, closeMenu } = useStore();
  const navLinks = siteConfig.nav;

  return (
    <AnimatePresence>
      {isMenuOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMenu}
            className="fixed inset-0 bg-charcoal/40 backdrop-blur-sm z-[60] lg:hidden"
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-0 top-0 bottom-0 w-full max-w-xs bg-white z-[70] flex flex-col lg:hidden"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-beige">
              <span className="font-serif text-2xl tracking-[0.2em] text-charcoal">
                {siteConfig.logo}
              </span>
              <button
                onClick={closeMenu}
                className="p-1.5 text-charcoal hover:text-gold transition-colors"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 flex flex-col px-6 py-8 gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="block font-serif text-2xl text-charcoal hover:text-gold transition-colors py-3 border-b border-beige/50"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="px-6 py-6 border-t border-beige">
              <p className="text-xs uppercase tracking-[0.2em] text-gold mb-2">
                Complimentary Shipping
              </p>
              <p className="text-sm text-muted-foreground">
                On all orders above ${siteConfig.commerce.freeShippingThreshold}. Lifetime warranty included.
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

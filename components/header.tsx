'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, Search, Menu } from 'lucide-react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { siteConfig } from '@/site.config';
import { CartDrawer } from './cart-drawer';
import { WishlistDrawer } from './wishlist-drawer';
import { MobileMenu } from './mobile-menu';
import { cn } from '@/lib/utils';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { openCart, openWishlist, openMenu, cartCount, wishlist } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = siteConfig.nav;

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-white/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(212,175,55,0.15)]'
            : 'bg-transparent'
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between lg:h-20">
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.slice(0, 3).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[13px] uppercase tracking-[0.15em] font-medium transition-colors duration-300 relative group text-charcoal hover:text-gold"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            <button
              onClick={openMenu}
              className="lg:hidden p-2 -ml-2 text-charcoal"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link
              href="/"
              className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center"
            >
              <span className="font-serif text-2xl lg:text-3xl tracking-[0.2em] text-charcoal">
                {siteConfig.logo}
              </span>
              <span className="text-[8px] uppercase tracking-[0.4em] text-gold mt-0.5 hidden sm:block">
                {siteConfig.logoSubtitle}
              </span>
            </Link>

            <div className="flex items-center gap-1 sm:gap-2">
              <Link
                href="/shop"
                className="p-2 text-charcoal hover:text-gold transition-colors hidden sm:block"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </Link>
              <button
                onClick={openWishlist}
                className="p-2 text-charcoal hover:text-gold transition-colors relative"
                aria-label="Wishlist"
              >
                <Heart className="h-5 w-5" />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-1 bg-gold text-white text-[10px] font-medium rounded-full h-4 w-4 flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </button>
              <button
                onClick={openCart}
                className="p-2 text-charcoal hover:text-gold transition-colors relative"
                aria-label="Cart"
              >
                <ShoppingBag className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 bg-gold text-white text-[10px] font-medium rounded-full h-4 w-4 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <CartDrawer />
      <WishlistDrawer />
      <MobileMenu />
    </>
  );
}

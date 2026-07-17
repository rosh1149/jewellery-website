'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { X, Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '@/lib/store';
import { siteConfig } from '@/site.config';

export function WishlistDrawer() {
  const { wishlist, isWishlistOpen, closeWishlist, toggleWishlist, addToCart } =
    useStore();

  const sym = siteConfig.commerce.currencySymbol;

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeWishlist}
            className="fixed inset-0 bg-charcoal/40 backdrop-blur-sm z-[60]"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-[70] flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-beige">
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-gold" />
                <h2 className="font-serif text-xl text-charcoal">Wishlist</h2>
              </div>
              <button
                onClick={closeWishlist}
                className="p-1.5 text-charcoal hover:text-gold transition-colors"
                aria-label="Close wishlist"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {wishlist.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <Heart className="h-12 w-12 text-beige mb-4" />
                  <p className="font-serif text-lg text-charcoal mb-2">
                    No favorites yet
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Tap the heart on any piece to save it here.
                  </p>
                </div>
              ) : (
                <ul className="space-y-5">
                  {wishlist.map((item) => (
                    <li key={item.id} className="flex gap-4">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeWishlist}
                        className="relative w-20 h-20 flex-shrink-0 bg-secondary overflow-hidden"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image_url}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeWishlist}
                          className="font-serif text-sm text-charcoal truncate hover:text-gold transition-colors"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {item.material}
                        </p>
                        <p className="font-serif text-sm text-charcoal mt-1">
                          {sym}
                          {item.price.toFixed(0)}
                        </p>
                        <div className="flex items-center gap-3 mt-2">
                          <button
                            onClick={() =>
                              addToCart({
                                id: item.id,
                                name: item.name,
                                slug: item.slug,
                                price: item.price,
                                image_url: item.image_url,
                                material: item.material,
                              } as any)
                            }
                            className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-charcoal hover:text-gold transition-colors"
                          >
                            <ShoppingBag className="h-3.5 w-3.5" />
                            Add to Bag
                          </button>
                          <button
                            onClick={() =>
                              toggleWishlist({
                                id: item.id,
                                name: item.name,
                                slug: item.slug,
                                price: item.price,
                                image_url: item.image_url,
                                material: item.material,
                              } as any)
                            }
                            className="text-[11px] uppercase tracking-wider text-muted-foreground hover:text-destructive transition-colors"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

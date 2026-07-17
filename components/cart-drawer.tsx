'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '@/lib/store';
import { siteConfig } from '@/site.config';

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    cartTotal,
  } = useStore();

  const sym = siteConfig.commerce.currencySymbol;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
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
                <ShoppingBag className="h-5 w-5 text-gold" />
                <h2 className="font-serif text-xl text-charcoal">Shopping Bag</h2>
              </div>
              <button
                onClick={closeCart}
                className="p-1.5 text-charcoal hover:text-gold transition-colors"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="h-12 w-12 text-beige mb-4" />
                  <p className="font-serif text-lg text-charcoal mb-2">
                    Your bag is empty
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Discover pieces designed for everyday icons.
                  </p>
                </div>
              ) : (
                <ul className="space-y-5">
                  {cart.map((item) => (
                    <li key={item.id} className="flex gap-4">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeCart}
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
                        <div className="flex justify-between gap-2">
                          <Link
                            href={`/product/${item.slug}`}
                            onClick={closeCart}
                            className="font-serif text-sm text-charcoal truncate hover:text-gold transition-colors"
                          >
                            {item.name}
                          </Link>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {item.material}
                        </p>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border border-beige">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1.5 text-charcoal hover:text-gold transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-3 text-sm text-charcoal min-w-[2rem] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1.5 text-charcoal hover:text-gold transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="font-serif text-sm text-charcoal">
                            {sym}
                            {(item.price * item.quantity).toFixed(0)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-beige px-6 py-5 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm uppercase tracking-wider text-muted-foreground">
                    Subtotal
                  </span>
                  <span className="font-serif text-2xl text-charcoal">
                    {sym}
                    {cartTotal.toFixed(0)}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Shipping and taxes calculated at checkout.
                </p>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="block w-full bg-charcoal text-white py-4 text-[13px] uppercase tracking-[0.2em] font-medium hover:bg-gold hover:text-charcoal transition-all duration-300 text-center"
                >
                  Checkout
                </Link>
                <button
                  onClick={closeCart}
                  className="w-full text-center text-[13px] uppercase tracking-[0.15em] text-charcoal hover:text-gold transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ProductCard } from '@/components/product-card';
import type { Product } from '@/lib/db-types';

export function BestSellers({ products }: { products: Product[] }) {
  if (!products || products.length === 0) return null;

  return (
    <section id="bestsellers" className="py-20 lg:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.3em] text-gold mb-4 block"
          >
            Most Loved
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl lg:text-5xl text-charcoal text-balance"
          >
            Best Sellers
          </motion.h2>
          <div className="mt-6 mx-auto w-16 h-px gold-line" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 lg:gap-x-8">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-[13px] uppercase tracking-[0.2em] font-medium text-charcoal border-b border-gold pb-1 hover:text-gold transition-colors"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}

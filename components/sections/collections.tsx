'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import type { Collection } from '@/lib/db-types';

export function Collections({ collections }: { collections: Collection[] }) {
  if (!collections || collections.length === 0) return null;

  return (
    <section id="collections" className="py-20 lg:py-32 bg-ivory">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.3em] text-gold mb-4 block"
          >
            Curated Edits
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl lg:text-5xl text-charcoal text-balance"
          >
            Featured Collections
          </motion.h2>
          <div className="mt-6 mx-auto w-16 h-px gold-line" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {collections.map((collection, i) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{
                duration: 0.7,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative overflow-hidden bg-secondary aspect-[4/5] cursor-pointer"
            >
              <Link
                href={`/shop?collection=${encodeURIComponent(collection.name)}`}
                className="absolute inset-0"
              >
                <div className="absolute inset-0 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={collection.image_url}
                    alt={collection.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent" />
                </div>

                <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-10">
                  <span className="text-[11px] uppercase tracking-[0.3em] text-white/70 mb-2">
                    Explore Collection
                  </span>
                  <h3 className="font-serif text-2xl lg:text-3xl text-white mb-2">
                    {collection.name}
                  </h3>
                  <p className="text-sm text-white/70 max-w-xs mb-4">
                    {collection.description}
                  </p>
                  <div className="flex items-center gap-2 text-white text-[13px] uppercase tracking-[0.15em] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Explore
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

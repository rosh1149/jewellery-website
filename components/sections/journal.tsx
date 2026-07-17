'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { journalPosts } from '@/lib/data';

export function Journal() {
  return (
    <section id="journal" className="py-20 lg:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs uppercase tracking-[0.3em] text-gold mb-4 block"
            >
              The Journal
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl lg:text-5xl text-charcoal text-balance"
            >
              Stories &amp; Guides
            </motion.h2>
          </div>
          <a
            href="#journal"
            className="hidden sm:inline-flex items-center gap-2 text-[13px] uppercase tracking-[0.2em] font-medium text-charcoal hover:text-gold transition-colors group"
          >
            View All Articles
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {journalPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary mb-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-charcoal text-[10px] uppercase tracking-[0.15em] font-medium px-3 py-1.5">
                  {post.category}
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                <span>{post.date}</span>
                <span className="w-1 h-1 rounded-full bg-gold" />
                <span>{post.readTime}</span>
              </div>

              <h3 className="font-serif text-xl lg:text-2xl text-charcoal leading-snug mb-3 group-hover:text-gold transition-colors duration-300">
                {post.title}
              </h3>

              <p className="text-sm text-muted-foreground leading-relaxed font-light">
                {post.excerpt}
              </p>

              <div className="mt-4 inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.15em] text-charcoal group-hover:text-gold transition-colors">
                Read More
                <ArrowUpRight className="h-3.5 w-3.5" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

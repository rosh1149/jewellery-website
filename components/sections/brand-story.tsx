'use client';

import { motion } from 'framer-motion';
import { siteConfig } from '@/site.config';

export function BrandStory() {
  const { story } = siteConfig;

  return (
    <section id="story" className="py-20 lg:py-32 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] overflow-hidden bg-secondary"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={story.image}
              alt={`${siteConfig.name} craftsmanship`}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm px-6 py-4">
              <p className="font-serif text-3xl gold-text">{story.badge}</p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground mt-1">
                {story.badgeSubtitle}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-xs uppercase tracking-[0.3em] text-gold mb-4 block">
              {story.eyebrow}
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl text-charcoal leading-tight text-balance mb-6">
              {story.title}
              <br />
              <span className="italic">{story.titleAccent}</span>
            </h2>
            <div className="w-16 h-px gold-line mb-8" />

            <div className="space-y-5 text-muted-foreground text-base lg:text-lg leading-relaxed font-light">
              {story.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-12">
              {story.stats.map((stat, i) => (
                <div key={i}>
                  <p className="font-serif text-4xl text-charcoal">
                    {stat.value}
                  </p>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

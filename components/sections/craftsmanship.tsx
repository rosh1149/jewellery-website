'use client';

import { motion } from 'framer-motion';
import { Gem, ShieldCheck, Sparkles, Award } from 'lucide-react';
import { siteConfig } from '@/site.config';

const iconMap: Record<string, typeof Gem> = {
  gem: Gem,
  sparkles: Sparkles,
  shield: ShieldCheck,
  award: Award,
};

export function Craftsmanship() {
  const { craftsmanship } = siteConfig;

  return (
    <section
      id="craftsmanship"
      className="relative py-20 lg:py-32 bg-charcoal overflow-hidden"
    >
      <div className="absolute inset-0 opacity-15">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={craftsmanship.backgroundImage}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.3em] text-gold mb-4 block"
          >
            {craftsmanship.eyebrow}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl lg:text-5xl text-white text-balance"
          >
            {craftsmanship.title}
            <br />
            <span className="italic gold-text">{craftsmanship.titleAccent}</span>
          </motion.h2>
          <div className="mt-6 mx-auto w-16 h-px gold-line" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {craftsmanship.pillars.map((pillar, i) => {
            const Icon = iconMap[pillar.icon] || Gem;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 mb-6 border border-gold/30 rounded-full group-hover:border-gold group-hover:bg-gold/10 transition-all duration-500">
                  <Icon className="h-6 w-6 text-gold" />
                </div>
                <h3 className="font-serif text-xl text-white mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed font-light">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

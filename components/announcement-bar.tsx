'use client';

import { motion } from 'framer-motion';
import { siteConfig } from '@/site.config';

export function AnnouncementBar() {
  const items = siteConfig.announcements;

  return (
    <div className="bg-charcoal text-white py-2.5 overflow-hidden relative z-40">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="flex whitespace-nowrap"
      >
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className="text-[11px] uppercase tracking-[0.25em] text-white/70 px-8 flex items-center gap-8"
          >
            {item}
            <span className="text-gold">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

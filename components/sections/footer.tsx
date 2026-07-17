'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Instagram, Facebook, Twitter } from 'lucide-react';
import { siteConfig } from '@/site.config';

const socialIcons: Record<string, typeof Instagram> = {
  instagram: Instagram,
  facebook: Facebook,
  twitter: Twitter,
};

export function Footer() {
  const { footer } = siteConfig;
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-charcoal text-white">
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-serif text-3xl lg:text-4xl text-white mb-3">
                {footer.newsletter.title}
              </h3>
              <p className="text-white/60 text-base font-light max-w-md">
                {footer.newsletter.description}
              </p>
            </motion.div>

            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={footer.newsletter.placeholder}
                className="flex-1 bg-transparent border border-white/20 px-5 py-4 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-gold transition-colors"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-white text-charcoal px-8 py-4 text-[13px] uppercase tracking-[0.2em] font-medium hover:bg-gold transition-all duration-300"
              >
                {subscribed ? footer.newsletter.successMessage : footer.newsletter.cta}
              </button>
            </motion.form>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <div className="flex flex-col">
              <span className="font-serif text-3xl tracking-[0.2em] text-white">
                {siteConfig.logo}
              </span>
              <span className="text-[8px] uppercase tracking-[0.4em] text-gold mt-1">
                {siteConfig.logoSubtitle}
              </span>
            </div>
            <p className="text-white/50 text-sm font-light leading-relaxed mt-5 max-w-xs">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-3 mt-6">
              {footer.social.map((social, i) => {
                const Icon = socialIcons[social.icon] || Instagram;
                return (
                  <a
                    key={i}
                    href={social.href}
                    className="w-10 h-10 border border-white/15 flex items-center justify-center text-white/60 hover:text-gold hover:border-gold transition-all duration-300"
                    aria-label="Social media"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {Object.entries(footer.linkGroups).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-[11px] uppercase tracking-[0.2em] text-gold mb-5">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/60 hover:text-white transition-colors duration-300 font-light"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">{footer.copyright}</p>
          <div className="flex items-center gap-6 text-xs text-white/40">
            {footer.legal.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-white/70 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

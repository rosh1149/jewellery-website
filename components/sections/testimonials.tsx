'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { siteConfig } from '@/site.config';

const testimonials = [
  {
    id: 't1',
    name: 'Amara K.',
    location: 'New York, NY',
    text: 'The craftsmanship is unreal. I wear my Aurelia necklace every single day and it still looks like the moment I unboxed it. This is what luxury should feel like.',
    rating: 5,
    product: 'Aurelia Gold Necklace',
  },
  {
    id: 't2',
    name: 'Priya S.',
    location: 'London, UK',
    text: 'I bought the Celeste pendant for my wedding and I cried when I opened the box. The pearl, the packaging, the note — every detail was considered.',
    rating: 5,
    product: 'Celeste Pearl Pendant',
  },
  {
    id: 't3',
    name: 'Sofia M.',
    location: 'Milan, IT',
    text: 'This is the only brand I trust for gold vermeil. The weight, the finish, the longevity. I have built my entire everyday stack with them.',
    rating: 5,
    product: 'Mira Stacking Ring',
  },
];

export function Testimonials() {
  const { testimonials: config } = siteConfig;

  return (
    <section className="py-20 lg:py-32 bg-ivory overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.3em] text-gold mb-4 block"
          >
            {config.eyebrow}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl lg:text-5xl text-charcoal text-balance"
          >
            {config.title}
          </motion.h2>
          <div className="mt-6 mx-auto w-16 h-px gold-line" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.7,
                delay: i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-white p-8 lg:p-10 flex flex-col"
            >
              <Quote className="h-8 w-8 text-gold mb-6" />

              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>

              <p className="text-charcoal text-base leading-relaxed font-light flex-1 mb-6">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              <div className="border-t border-beige pt-5">
                <p className="font-serif text-lg text-charcoal">
                  {testimonial.name}
                </p>
                <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground mt-1">
                  {testimonial.location}
                </p>
                <p className="text-xs text-gold mt-2">
                  Purchased {testimonial.product}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 flex flex-wrap justify-center items-center gap-8 lg:gap-16 border-t border-beige pt-12"
        >
          {config.stats.map((stat, i) => (
            <div key={i} className="flex items-center gap-8 lg:gap-16">
              {i > 0 && <div className="hidden sm:block w-px h-12 bg-beige" />}
              <div className="text-center">
                <p className="font-serif text-4xl text-charcoal">{stat.value}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-1">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

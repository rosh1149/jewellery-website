'use client';

import { motion } from 'framer-motion';
import { Heart, Eye, Star } from 'lucide-react';
import Link from 'next/link';
import type { Product } from '@/lib/db-types';
import { useStore } from '@/lib/store';
import { siteConfig } from '@/site.config';
import { cn } from '@/lib/utils';

export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const hasSale =
    product.compare_at_price &&
    Number(product.compare_at_price) > Number(product.price);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.6,
        delay: (index % 4) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary mb-4">
        <Link href={`/product/${product.slug}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        {product.badge && (
          <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-charcoal text-[10px] uppercase tracking-[0.15em] font-medium px-3 py-1.5">
            {product.badge}
          </span>
        )}

        {hasSale && (
          <span className="absolute top-3 left-3 bg-gold text-white text-[10px] uppercase tracking-[0.15em] font-medium px-3 py-1.5 mt-8">
            Sale
          </span>
        )}

        <button
          onClick={() => toggleWishlist(product)}
          className={cn(
            'absolute top-3 right-3 p-2 backdrop-blur-sm transition-all duration-300',
            isInWishlist(product.id)
              ? 'bg-gold text-white'
              : 'bg-white/90 text-charcoal hover:bg-white'
          )}
          aria-label="Toggle wishlist"
        >
          <Heart
            className={cn('h-4 w-4', isInWishlist(product.id) && 'fill-current')}
          />
        </button>

        <div className="absolute inset-x-0 bottom-0 flex translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out">
          <button
            onClick={() => addToCart(product)}
            className="flex-1 bg-charcoal text-white py-3.5 text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-gold hover:text-charcoal transition-colors duration-300"
          >
            Add to Bag
          </button>
          <Link
            href={`/product/${product.slug}`}
            className="bg-white/95 text-charcoal px-4 hover:bg-gold transition-colors duration-300 flex items-center"
          >
            <Eye className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div>
        {product.collection && (
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1">
            {product.collection.name}
          </p>
        )}
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-serif text-base lg:text-lg text-charcoal leading-snug mb-1 hover:text-gold transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-1 mb-2">
          <Star className="h-3 w-3 fill-gold text-gold" />
          <span className="text-xs text-muted-foreground">
            {product.rating} ({product.reviews_count})
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-serif text-lg text-charcoal">
            {siteConfig.commerce.currencySymbol}
            {Number(product.price).toFixed(0)}
          </span>
          {hasSale && (
            <span className="text-sm text-muted-foreground line-through">
              {siteConfig.commerce.currencySymbol}
              {Number(product.compare_at_price).toFixed(0)}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

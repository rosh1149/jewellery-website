'use client';

import { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Heart,
  Star,
  Minus,
  Plus,
  ChevronRight,
  Truck,
  RotateCcw,
  ShieldCheck,
  Lock,
} from 'lucide-react';
import { StoreProvider, useStore } from '@/lib/store';
import { AnnouncementBar } from '@/components/announcement-bar';
import { Header } from '@/components/header';
import { Footer } from '@/components/sections/footer';
import { ProductCard } from '@/components/product-card';
import {
  fetchProductBySlug,
  fetchRelatedProducts,
} from '@/lib/api';
import type { Product } from '@/lib/db-types';
import { siteConfig } from '@/site.config';
import { cn } from '@/lib/utils';

function ProductDetailContent({ slug }: { slug: string }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const { addToCart, toggleWishlist, isInWishlist, openCart } = useStore();

  useEffect(() => {
    setLoading(true);
    fetchProductBySlug(slug)
      .then((p) => {
        setProduct(p);
        if (p) {
          fetchRelatedProducts(p.id, p.category_id, 4)
            .then(setRelated)
            .catch(console.error);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="font-serif text-3xl text-charcoal">Piece not found</p>
        <Link
          href="/shop"
          className="text-[13px] uppercase tracking-[0.2em] text-gold border-b border-gold pb-1"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const allImages =
    product.images && product.images.length > 0
      ? product.images
      : [product.image_url];

  const hasSale =
    product.compare_at_price &&
    Number(product.compare_at_price) > Number(product.price);
  const sym = siteConfig.commerce.currencySymbol;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="pt-4">
        {/* Breadcrumb */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
          <nav className="flex items-center gap-1 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/shop" className="hover:text-gold transition-colors">
              Shop
            </Link>
            {product.category && (
              <>
                <ChevronRight className="h-3 w-3" />
                <Link
                  href={`/shop?category=${product.category.slug}`}
                  className="hover:text-gold transition-colors"
                >
                  {product.category.name}
                </Link>
              </>
            )}
            <ChevronRight className="h-3 w-3" />
            <span className="text-charcoal truncate">{product.name}</span>
          </nav>
        </div>

        {/* Product main */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Gallery */}
            <div>
              <motion.div
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="relative aspect-[4/5] overflow-hidden bg-secondary mb-4"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={allImages[activeImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.badge && (
                  <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-charcoal text-[10px] uppercase tracking-[0.15em] font-medium px-3 py-1.5">
                    {product.badge}
                  </span>
                )}
              </motion.div>

              {/* Thumbnails */}
              {allImages.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {allImages.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={cn(
                        'aspect-square overflow-hidden bg-secondary border-2 transition-all',
                        activeImage === i
                          ? 'border-gold'
                          : 'border-transparent hover:border-beige'
                      )}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img}
                        alt={`${product.name} ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div>
              {product.collection && (
                <p className="text-[11px] uppercase tracking-[0.3em] text-gold mb-3">
                  {product.collection.name}
                </p>
              )}
              <h1 className="font-serif text-3xl lg:text-4xl text-charcoal mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        'h-4 w-4',
                        i < Math.round(product.rating)
                          ? 'fill-gold text-gold'
                          : 'text-beige'
                      )}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} ({product.reviews_count} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-6">
                <span className="font-serif text-3xl text-charcoal">
                  {sym}
                  {Number(product.price).toFixed(0)}
                </span>
                {hasSale && (
                  <>
                    <span className="text-lg text-muted-foreground line-through">
                      {sym}
                      {Number(product.compare_at_price).toFixed(0)}
                    </span>
                    <span className="text-xs uppercase tracking-wider bg-gold text-white px-2 py-1">
                      Save {sym}
                      {(
                        Number(product.compare_at_price) -
                        Number(product.price)
                      ).toFixed(0)}
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="text-muted-foreground text-base leading-relaxed font-light mb-6">
                {product.description}
              </p>

              {/* Material */}
              <div className="border-t border-b border-beige py-4 mb-6 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground uppercase tracking-wider text-xs">
                    Material
                  </span>
                  <span className="text-charcoal">{product.material}</span>
                </div>
                {product.category && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground uppercase tracking-wider text-xs">
                      Category
                    </span>
                    <span className="text-charcoal">
                      {product.category.name}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground uppercase tracking-wider text-xs">
                    Stock
                  </span>
                  <span
                    className={cn(
                      product.stock > 10
                        ? 'text-charcoal'
                        : 'text-gold font-medium'
                    )}
                  >
                    {product.stock > 10
                      ? 'In Stock'
                      : `Only ${product.stock} left`}
                  </span>
                </div>
              </div>

              {/* Quantity + Add to cart */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center border border-beige">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 text-charcoal hover:text-gold transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="px-4 text-charcoal min-w-[3rem] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 text-charcoal hover:text-gold transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className={cn(
                    'flex-1 py-4 text-[13px] uppercase tracking-[0.2em] font-medium transition-all duration-300',
                    added
                      ? 'bg-green-600 text-white'
                      : 'bg-charcoal text-white hover:bg-gold hover:text-charcoal'
                  )}
                >
                  {added ? 'Added to Bag!' : 'Add to Bag'}
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  className={cn(
                    'p-4 border transition-all',
                    isInWishlist(product.id)
                      ? 'border-gold bg-gold text-white'
                      : 'border-beige text-charcoal hover:border-gold'
                  )}
                  aria-label="Toggle wishlist"
                >
                  <Heart
                    className={cn(
                      'h-5 w-5',
                      isInWishlist(product.id) && 'fill-current'
                    )}
                  />
                </button>
              </div>

              <button
                onClick={openCart}
                className="w-full border border-charcoal py-4 text-[13px] uppercase tracking-[0.2em] font-medium text-charcoal hover:bg-charcoal hover:text-white transition-all duration-300 mb-8"
              >
                View Bag & Checkout
              </button>

              {/* Trust badges */}
              <div className="grid grid-cols-2 gap-4">
                <TrustBadge
                  icon={Truck}
                  title="Free Shipping"
                  desc="On orders over $150"
                />
                <TrustBadge
                  icon={RotateCcw}
                  title="30-Day Returns"
                  desc="No questions asked"
                />
                <TrustBadge
                  icon={ShieldCheck}
                  title="Lifetime Warranty"
                  desc="Free repairs forever"
                />
                <TrustBadge
                  icon={Lock}
                  title="Secure Checkout"
                  desc="Encrypted & protected"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section className="py-20 bg-ivory">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <span className="text-xs uppercase tracking-[0.3em] text-gold mb-4 block">
                  You May Also Like
                </span>
                <h2 className="font-serif text-3xl lg:text-4xl text-charcoal">
                  Complete Your Collection
                </h2>
                <div className="mt-6 mx-auto w-16 h-px gold-line" />
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 lg:gap-x-8">
                {related.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}

function TrustBadge({
  icon: Icon,
  title,
  desc,
}: {
  icon: typeof Truck;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="h-5 w-5 text-gold flex-shrink-0 mt-0.5" />
      <div>
        <p className="text-sm font-medium text-charcoal">{title}</p>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
    </div>
  );
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);

  return (
    <StoreProvider>
      <ProductDetailContent slug={slug} />
    </StoreProvider>
  );
}

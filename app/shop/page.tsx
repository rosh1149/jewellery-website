'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';
import { StoreProvider } from '@/lib/store';
import { AnnouncementBar } from '@/components/announcement-bar';
import { Header } from '@/components/header';
import { Footer } from '@/components/sections/footer';
import { ProductCard } from '@/components/product-card';
import { fetchProducts, fetchCategories, fetchCollections } from '@/lib/api';
import type { Product, Category, Collection } from '@/lib/db-types';
import { cn } from '@/lib/utils';

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'New Arrivals' },
  { value: 'best-selling', label: 'Best Selling' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

function ShopContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || 'all'
  );
  const [selectedCollection, setSelectedCollection] = useState(
    searchParams.get('collection') || 'all'
  );
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'featured');

  useEffect(() => {
    fetchCategories().then(setCategories).catch(console.error);
    fetchCollections().then(setCollections).catch(console.error);
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchProducts({
      category: selectedCategory,
      collection: selectedCollection,
      sort: sortBy,
    })
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedCategory, selectedCollection, sortBy]);

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="pt-4">
        {/* Page header */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs uppercase tracking-[0.3em] text-gold mb-4 block"
          >
            The Collection
          </motion.span>
          <h1 className="font-serif text-4xl lg:text-5xl text-charcoal">
            Shop All Jewelry
          </h1>
          <div className="mt-6 mx-auto w-16 h-px gold-line" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-8 border-b border-beige pb-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 text-[13px] uppercase tracking-[0.15em] font-medium text-charcoal hover:text-gold transition-colors"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>

            <div className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground hidden sm:block">
                {products.length} {products.length === 1 ? 'piece' : 'pieces'}
              </span>
              <div className="flex items-center gap-2">
                <label className="text-xs uppercase tracking-wider text-muted-foreground hidden sm:block">
                  Sort
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-sm border border-beige bg-white px-3 py-2 text-charcoal focus:outline-none focus:border-gold transition-colors cursor-pointer"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex gap-8">
            {/* Sidebar filters */}
            <aside
              className={cn(
                'w-60 flex-shrink-0 transition-all duration-300',
                showFilters
                  ? 'block fixed inset-0 z-[80] bg-white p-6 overflow-y-auto lg:relative lg:bg-transparent lg:p-0 lg:block'
                  : 'hidden lg:block'
              )}
            >
              {showFilters && (
                <div className="flex items-center justify-between mb-6 lg:hidden">
                  <span className="font-serif text-xl">Filters</span>
                  <button onClick={() => setShowFilters(false)}>
                    <X className="h-5 w-5" />
                  </button>
                </div>
              )}

              <FilterGroup title="Category">
                <FilterOption
                  label="All Categories"
                  checked={selectedCategory === 'all'}
                  onChange={() => setSelectedCategory('all')}
                />
                {categories.map((cat) => (
                  <FilterOption
                    key={cat.id}
                    label={cat.name}
                    checked={selectedCategory === cat.slug}
                    onChange={() => setSelectedCategory(cat.slug)}
                  />
                ))}
              </FilterGroup>

              <FilterGroup title="Collection">
                <FilterOption
                  label="All Collections"
                  checked={selectedCollection === 'all'}
                  onChange={() => setSelectedCollection('all')}
                />
                {collections.map((col) => (
                  <FilterOption
                    key={col.id}
                    label={col.name}
                    checked={selectedCollection === col.name}
                    onChange={() => setSelectedCollection(col.name)}
                  />
                ))}
              </FilterGroup>

              {showFilters && (
                <button
                  onClick={() => setShowFilters(false)}
                  className="mt-6 w-full bg-charcoal text-white py-3 text-[13px] uppercase tracking-[0.2em] font-medium hover:bg-gold hover:text-charcoal transition-colors lg:hidden"
                >
                  Show Results
                </button>
              )}
            </aside>

            {/* Product grid */}
            <div className="flex-1">
              {loading ? (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-6 lg:gap-x-8">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="aspect-[4/5] bg-secondary animate-pulse"
                    />
                  ))}
                </div>
              ) : products.length === 0 ? (
                <div className="text-center py-20">
                  <p className="font-serif text-2xl text-charcoal mb-2">
                    No pieces found
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Try adjusting your filters.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-6 lg:gap-x-8">
                  {products.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-8">
      <h3 className="text-[11px] uppercase tracking-[0.2em] text-charcoal font-medium mb-4">
        {title}
      </h3>
      <div className="space-y-2.5">{children}</div>
    </div>
  );
}

function FilterOption({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group">
      <span
        className={cn(
          'w-4 h-4 border flex items-center justify-center transition-all',
          checked
            ? 'bg-gold border-gold'
            : 'border-beige group-hover:border-gold'
        )}
      >
        {checked && (
          <svg
            width="10"
            height="8"
            viewBox="0 0 10 8"
            fill="none"
            className="text-white"
          >
            <path
              d="M1 4L4 7L9 1"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        )}
      </span>
      <span
        className={cn(
          'text-sm transition-colors',
          checked ? 'text-charcoal font-medium' : 'text-muted-foreground'
        )}
        onClick={onChange}
      >
        {label}
      </span>
      <input
        type="radio"
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
    </label>
  );
}

export default function ShopPage() {
  return (
    <StoreProvider>
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          </div>
        }
      >
        <ShopContent />
      </Suspense>
    </StoreProvider>
  );
}

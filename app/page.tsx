'use client';

import { useEffect, useState } from 'react';
import { StoreProvider } from '@/lib/store';
import { AnnouncementBar } from '@/components/announcement-bar';
import { Header } from '@/components/header';
import { Hero } from '@/components/sections/hero';
import { Collections } from '@/components/sections/collections';
import { BrandStory } from '@/components/sections/brand-story';
import { BestSellers } from '@/components/sections/best-sellers';
import { Craftsmanship } from '@/components/sections/craftsmanship';
import { Testimonials } from '@/components/sections/testimonials';
import { Journal } from '@/components/sections/journal';
import { Footer } from '@/components/sections/footer';
import { fetchBestSellers, fetchCollections } from '@/lib/api';
import type { Product, Collection } from '@/lib/db-types';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);

  useEffect(() => {
    Promise.all([fetchBestSellers(8), fetchCollections()])
      .then(([p, c]) => {
        setProducts(p);
        setCollections(c);
      })
      .catch(console.error);
  }, []);

  return (
    <StoreProvider>
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <Collections collections={collections} />
        <BrandStory />
        <BestSellers products={products} />
        <Craftsmanship />
        <Testimonials />
        <Journal />
      </main>
      <Footer />
    </StoreProvider>
  );
}

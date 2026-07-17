export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  material: string;
  collection: string;
  image: string;
  badge?: string;
  rating: number;
  reviews: number;
};

export type Collection = {
  id: string;
  name: string;
  description: string;
  image: string;
  count: number;
};

export type Testimonial = {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
  product: string;
};

export type JournalPost = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  readTime: string;
};

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Aurelia Gold Necklace',
    price: 189,
    category: 'Necklaces',
    material: '18k Gold Vermeil',
    collection: 'Everyday Luxury',
    image:
      'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=900',
    badge: 'Bestseller',
    rating: 4.9,
    reviews: 214,
  },
  {
    id: 'p2',
    name: 'Lumen Diamond Studs',
    price: 245,
    category: 'Earrings',
    material: 'Sterling Silver',
    collection: 'Signature',
    image:
      'https://images.pexels.com/photos/1454170/pexels-photo-1454170.jpeg?auto=compress&cs=tinysrgb&w=900',
    badge: 'New',
    rating: 4.8,
    reviews: 132,
  },
  {
    id: 'p3',
    name: 'Solenne Hoop Earrings',
    price: 159,
    category: 'Earrings',
    material: '14k Gold Plated',
    collection: 'Everyday Luxury',
    image:
      'https://images.pexels.com/photos/3682284/pexels-photo-3682284.jpeg?auto=compress&cs=tinysrgb&w=900',
    rating: 4.7,
    reviews: 98,
  },
  {
    id: 'p4',
    name: 'Celeste Pearl Pendant',
    price: 219,
    category: 'Necklaces',
    material: 'Freshwater Pearl',
    collection: 'Bridal',
    image:
      'https://images.pexels.com/photos/1454172/pexels-photo-1454172.jpeg?auto=compress&cs=tinysrgb&w=900',
    badge: 'Limited',
    rating: 5.0,
    reviews: 64,
  },
  {
    id: 'p5',
    name: 'Mira Stacking Ring',
    price: 129,
    category: 'Rings',
    material: '18k Gold Vermeil',
    collection: 'Everyday Luxury',
    image:
      'https://images.pexels.com/photos/4488676/pexels-photo-4488676.jpeg?auto=compress&cs=tinysrgb&w=900',
    rating: 4.9,
    reviews: 187,
  },
  {
    id: 'p6',
    name: 'Vesta Statement Ring',
    price: 289,
    category: 'Rings',
    material: 'Sterling Silver',
    collection: 'Statement',
    image:
      'https://images.pexels.com/photos/4480-813/pexels-photo-4480813.jpeg?auto=compress&cs=tinysrgb&w=900',
    badge: 'Bestseller',
    rating: 4.8,
    reviews: 142,
  },
  {
    id: 'p7',
    name: 'Elara Tennis Bracelet',
    price: 329,
    category: 'Bracelets',
    material: '14k Gold Plated',
    collection: 'Signature',
    image:
      'https://images.pexels.com/photos/3682294/pexels-photo-3682294.jpeg?auto=compress&cs=tinysrgb&w=900',
    rating: 4.9,
    reviews: 76,
  },
  {
    id: 'p8',
    name: 'Noor Charm Bracelet',
    price: 175,
    category: 'Bracelets',
    material: '18k Gold Vermeil',
    collection: 'Everyday Luxury',
    image:
      'https://images.pexels.com/photos/6952377/pexels-photo-6952377.jpeg?auto=compress&cs=tinysrgb&w=900',
    badge: 'New',
    rating: 4.7,
    reviews: 53,
  },
];

export const collections: Collection[] = [
  {
    id: 'c1',
    name: 'Everyday Luxury',
    description: 'Effortless pieces for the modern wardrobe.',
    image:
      'https://images.pexels.com/photos/3682284/pexels-photo-3682284.jpeg?auto=compress&cs=tinysrgb&w=1200',
    count: 24,
  },
  {
    id: 'c2',
    name: 'Statement Pieces',
    description: 'Bold designs that command attention.',
    image:
      'https://images.pexels.com/photos/4480813/pexels-photo-4480813.jpeg?auto=compress&cs=tinysrgb&w=1200',
    count: 18,
  },
  {
    id: 'c3',
    name: 'Bridal Collection',
    description: 'Timeless elegance for your forever moment.',
    image:
      'https://images.pexels.com/photos/1454172/pexels-photo-1454172.jpeg?auto=compress&cs=tinysrgb&w=1200',
    count: 12,
  },
  {
    id: 'c4',
    name: 'Signature',
    description: 'The icons that define Roha.',
    image:
      'https://images.pexels.com/photos/3682294/pexels-photo-3682294.jpeg?auto=compress&cs=tinysrgb&w=1200',
    count: 9,
  },
];

export const testimonials: Testimonial[] = [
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
    text: 'Roha is the only brand I trust for gold vermeil. The weight, the finish, the longevity. I have built my entire everyday stack with them.',
    rating: 5,
    product: 'Mira Stacking Ring',
  },
];

export const journalPosts: JournalPost[] = [
  {
    id: 'j1',
    title: 'How to Care for Gold Vermeil Jewelry',
    excerpt:
      'A simple ritual to keep your pieces luminous for years — from daily wear to seasonal storage.',
    category: 'Jewelry Care',
    date: 'Jul 2, 2026',
    image:
      'https://images.pexels.com/photos/3682284/pexels-photo-3682284.jpeg?auto=compress&cs=tinysrgb&w=800',
    readTime: '4 min read',
  },
  {
    id: 'j2',
    title: 'The Art of Stacking: A Modern Guide',
    excerpt:
      'From minimalist duos to curated arm parties — how to build a stack that feels unmistakably you.',
    category: 'Styling Guide',
    date: 'Jun 18, 2026',
    image:
      'https://images.pexels.com/photos/4488676/pexels-photo-4488676.jpeg?auto=compress&cs=tinysrgb&w=800',
    readTime: '6 min read',
  },
  {
    id: 'j3',
    title: 'Gifting With Intention This Season',
    excerpt:
      'Meaningful jewelry gifts for every relationship and milestone — chosen with heart, not guesswork.',
    category: 'Gift Guide',
    date: 'Jun 4, 2026',
    image:
      'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=800',
    readTime: '5 min read',
  },
];

export const navLinks = [
  { label: 'Collections', href: '#collections' },
  { label: 'Bestsellers', href: '#bestsellers' },
  { label: 'Craftsmanship', href: '#craftsmanship' },
  { label: 'Our Story', href: '#story' },
  { label: 'Journal', href: '#journal' },
];

// =============================================================
// ROHA SITE CONFIGURATION
// =============================================================
// Change ONLY this file to rebrand the entire site for a new
// jewelry brand. Every component, page, and email reads from
// this config. No other file needs editing to white-label.
// =============================================================

export const siteConfig = {
  // --- Brand identity ---
  name: 'Roha',
  tagline: 'Fine Jewelry',
  description:
    'Designed for everyday icons. A premium jewelry destination crafted with timeless elegance, exceptional materials, and modern sophistication.',

  // --- Visual identity ---
  logo: 'ROHA',
  logoSubtitle: 'Fine Jewelry',

  // --- Colors (also reflected in tailwind.config.ts + globals.css) ---
  colors: {
    gold: '#D4AF37',
    goldLight: '#E8C97A',
    goldDark: '#B8923A',
    charcoal: '#1C1C1C',
    beige: '#E9DFD2',
    ivory: '#FAF8F5',
    white: '#FFFFFF',
  },

  // --- Typography ---
  fonts: {
    heading: 'Playfair Display',
    body: 'Inter',
  },

  // --- Hero section ---
  hero: {
    eyebrow: 'Modern Luxury Jewelry',
    title: 'Designed for',
    titleAccent: 'Everyday Icons',
    subtitle:
      'Timeless jewelry, crafted with intention. Pieces that move with you from morning to moonlight.',
    primaryCta: { label: 'Shop Collection', href: '/shop' },
    secondaryCta: { label: 'Discover Roha', href: '/#story' },
    image:
      'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=1920',
  },

  // --- Brand story ---
  story: {
    eyebrow: 'Our Story',
    title: 'Jewelry that tells',
    titleAccent: 'your story',
    paragraphs: [
      'Roha was born from a simple belief: that luxury should be lived in, not locked away. Every piece we create is designed to move with you — through your days, your milestones, your quiet moments of confidence.',
      'We work with master artisans across Italy and Turkey, sourcing only the finest recycled gold and ethically-sourced stones. Each piece passes through more than thirty pairs of hands before it reaches yours.',
      'This is not fast fashion. This is jewelry made to be kept, worn, and passed on — the way true luxury always has been.',
    ],
    image:
      'https://images.pexels.com/photos/4488676/pexels-photo-4488676.jpeg?auto=compress&cs=tinysrgb&w=1200',
    badge: 'Est. 2024',
    badgeSubtitle: 'Crafted in Italy',
    stats: [
      { value: '30+', label: 'Artisan Hands' },
      { value: '100%', label: 'Recycled Gold' },
      { value: '∞', label: 'Lifetime Warranty' },
    ],
  },

  // --- Craftsmanship pillars ---
  craftsmanship: {
    eyebrow: 'The Roha Standard',
    title: 'Craftsmanship Without',
    titleAccent: 'Compromise',
    pillars: [
      {
        icon: 'gem',
        title: 'Ethically Sourced',
        description:
          '100% recycled gold and conflict-free stones, traceable from origin to your jewelry box.',
      },
      {
        icon: 'sparkles',
        title: 'Master Crafted',
        description:
          'Each piece passes through 30+ artisan hands in our Italian and Turkish ateliers.',
      },
      {
        icon: 'shield',
        title: 'Lifetime Warranty',
        description:
          'We stand behind every piece forever. Free repairs, re-plating, and restoration.',
      },
      {
        icon: 'award',
        title: 'Certified Quality',
        description:
          'Hallmarked and certified to international standards for gold purity and stone grading.',
      },
    ],
    backgroundImage:
      'https://images.pexels.com/photos/3682284/pexels-photo-3682284.jpeg?auto=compress&cs=tinysrgb&w=1920',
  },

  // --- Testimonials ---
  testimonials: {
    eyebrow: 'Loved by Thousands',
    title: 'From Our Community',
    stats: [
      { value: '12,000+', label: 'Happy Customers' },
      { value: '4.9★', label: 'Average Rating' },
      { value: '98%', label: 'Would Recommend' },
    ],
  },

  // --- Announcement bar ---
  announcements: [
    'Complimentary Shipping Over $150',
    'Lifetime Warranty on Every Piece',
    'Ethically Sourced Recycled Gold',
    '30-Day Free Returns',
    'Crafted in Italy',
  ],

  // --- Navigation ---
  nav: [
    { label: 'Shop', href: '/shop' },
    { label: 'Collections', href: '/#collections' },
    { label: 'Bestsellers', href: '/#bestsellers' },
    { label: 'Craftsmanship', href: '/#craftsmanship' },
    { label: 'Our Story', href: '/#story' },
    { label: 'Journal', href: '/#journal' },
  ],

  // --- Footer ---
  footer: {
    newsletter: {
      title: 'Join the Roha Circle',
      description:
        'Early access to new collections, private events, and a welcome gift of 10% off your first order.',
      cta: 'Subscribe',
      successMessage: 'Welcome!',
      placeholder: 'Enter your email',
    },
    social: [
      { icon: 'instagram', href: '#' },
      { icon: 'facebook', href: '#' },
      { icon: 'twitter', href: '#' },
    ],
    linkGroups: {
      Shop: [
        { label: 'Necklaces', href: '/shop?category=necklaces' },
        { label: 'Earrings', href: '/shop?category=earrings' },
        { label: 'Rings', href: '/shop?category=rings' },
        { label: 'Bracelets', href: '/shop?category=bracelets' },
        { label: 'New Arrivals', href: '/shop?sort=newest' },
      ],
      Company: [
        { label: 'Our Story', href: '/#story' },
        { label: 'Craftsmanship', href: '/#craftsmanship' },
        { label: 'Sustainability', href: '#' },
        { label: 'Careers', href: '#' },
        { label: 'Press', href: '#' },
      ],
      Support: [
        { label: 'Contact Us', href: '#' },
        { label: 'Shipping & Returns', href: '#' },
        { label: 'Warranty & Repairs', href: '#' },
        { label: 'Jewelry Care', href: '#' },
        { label: 'Size Guide', href: '#' },
      ],
    },
    legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Cookie Policy', href: '#' },
    ],
    copyright: '© 2026 Roha. All rights reserved.',
  },

  // --- Commerce settings ---
  commerce: {
    currency: 'USD',
    currencySymbol: '$',
    freeShippingThreshold: 150,
    taxRate: 0.08,
    shippingFlatRate: 0,
  },

  // --- Admin settings ---
  admin: {
    ownerEmail: 'admin@roha.com',
    loginPath: '/admin/login',
    dashboardPath: '/admin',
  },
} as const;

export type SiteConfig = typeof siteConfig;

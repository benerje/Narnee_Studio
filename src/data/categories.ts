import type { Category } from '../types';

export const categories: Category[] = [
  {
    id: 'cat-arts',
    name: 'Arts',
    slug: 'arts',
    description: 'Original handmade art across textures, surfaces, and stories.',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=1200&auto=format&fit=crop',
    subcategories: [
      { id: 'fabric-art', name: 'Fabric Art', slug: 'fabric-art' },
      { id: 'canvas-art', name: 'Canvas Art', slug: 'canvas-art' },
      { id: 'glass-art', name: 'Glass Art', slug: 'glass-art' },
      { id: 'mdf-board-art', name: 'MDF Board Art', slug: 'mdf-board-art' },
      { id: 'resin-art', name: 'Resin Art', slug: 'resin-art' },
      { id: 'stone-art', name: 'Stone Art', slug: 'stone-art' },
    ],
  },
  {
    id: 'cat-fabric-art',
    name: 'Fabric Art',
    slug: 'fabric-art-collection',
    description: 'Hand-painted, printed, and embroidered textiles made with care.',
    image: 'https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?q=80&w=1200&auto=format&fit=crop',
    subcategories: [
      { id: 'painting', name: 'Painting', slug: 'fabric-painting' },
      { id: 'printing', name: 'Printing', slug: 'fabric-printing' },
      { id: 'embroidery-design', name: 'Embroidery Design', slug: 'embroidery-design' },
      { id: 'stone-design', name: 'Stone Design', slug: 'stone-design' },
    ],
  },
  {
    id: 'cat-hampers',
    name: 'Hampers',
    slug: 'hampers',
    description: 'Thoughtfully curated gift hampers for life’s sweetest moments.',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=1200&auto=format&fit=crop',
    subcategories: [
      { id: 'birthday-hampers', name: 'Birthday Hampers', slug: 'birthday-hampers' },
      { id: 'newborn-baby-hampers', name: 'Newborn Baby Hampers', slug: 'newborn-baby-hampers' },
      { id: 'marriage-hampers', name: 'Marriage Hampers', slug: 'marriage-hampers' },
      { id: 'proposal-hampers', name: 'Proposal Hampers', slug: 'proposal-hampers' },
    ],
  },
  {
    id: 'cat-photo-creative',
    name: 'Photo & Creative Art',
    slug: 'photo-creative-art',
    description: 'Memories transformed into handmade keepsakes you can hold.',
    image: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?q=80&w=1200&auto=format&fit=crop',
    subcategories: [
      { id: 'photo-thread-work', name: 'Photo Thread Work', slug: 'photo-thread-work' },
      { id: 'resin-work', name: 'Resin Work', slug: 'resin-work' },
      { id: 'flowers-pipe-cleaner', name: 'Flowers with Pipe Cleaner', slug: 'pipe-cleaner-flowers' },
      { id: 'shine-art-photo', name: 'Shine Art Photo', slug: 'shine-art-photo' },
    ],
  },
  {
    id: 'cat-personalized',
    name: 'Personalized & Accessories',
    slug: 'personalized-accessories',
    description: 'Custom-made pieces designed to carry your name and your story.',
    image: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?q=80&w=1200&auto=format&fit=crop',
    subcategories: [
      { id: 'invitation-cards', name: 'Invitation Cards', slug: 'invitation-cards' },
      { id: 'fridge-magnets', name: 'Fridge Magnets', slug: 'fridge-magnets' },
      { id: 'key-chains', name: 'Key Chains', slug: 'key-chains' },
      { id: 'handbags', name: 'Handbags', slug: 'handbags' },
    ],
  },
  {
    id: 'cat-lifestyle',
    name: 'Lifestyle & Supplies',
    slug: 'lifestyle-supplies',
    description: 'Beautiful decor and quality supplies for inspired living.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1200&auto=format&fit=crop',
    subcategories: [
      { id: 'home-decor', name: 'Home Decor', slug: 'home-decor' },
      { id: 'art-supplies', name: 'Art Supplies', slug: 'art-supplies' },
    ],
  },
];

export const navCategories = [
  { name: 'Arts', slug: 'arts' },
  { name: 'Fabric Art', slug: 'fabric-art-collection' },
  { name: 'Hampers', slug: 'hampers' },
  { name: 'Personalized Gifts', slug: 'personalized-accessories' },
  { name: 'Home Decor', slug: 'home-decor' },
  { name: 'Art Supplies', slug: 'art-supplies' },
];
